import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, X, Sparkles, MessageSquare, AlertCircle } from 'lucide-react';

interface VoiceAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSpeechTranscribed: (transcript: string) => void;
  lastAgentResponse?: string;
}

export const VoiceAgentModal: React.FC<VoiceAgentModalProps> = ({
  isOpen,
  onClose,
  onSpeechTranscribed,
  lastAgentResponse,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceStatus, setVoiceStatus] = useState<string>('Listening... Speak your question');
  const [isSpeakingAgent, setIsSpeakingAgent] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (!isOpen) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsListening(false);
      setIsSpeakingAgent(false);
      setTranscript('');
      setMicError(null);
      return;
    }

    // Auto-read last agent response if available, then listen
    if (lastAgentResponse && 'speechSynthesis' in window) {
      speakText(lastAgentResponse);
    } else {
      startListening();
    }

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isOpen]);

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    // Clean markdown asterisks and URLs
    const cleanText = text
      .replace(/[*_#`]/g, '')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.96;
    utterance.pitch = 1.02;

    // Pick best English voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice =
      voices.find(
        (v) =>
          v.lang.startsWith('en') &&
          (v.name.includes('Samantha') ||
            v.name.includes('Victoria') ||
            v.name.includes('Serena') ||
            v.name.includes('Natural') ||
            v.name.includes('Google') ||
            v.name.includes('Karen'))
      ) || voices.find((v) => v.lang.startsWith('en'));

    if (englishVoice) utterance.voice = englishVoice;

    utterance.onstart = () => {
      setIsSpeakingAgent(true);
      setVoiceStatus('Victoria is speaking...');
    };

    utterance.onend = () => {
      setIsSpeakingAgent(false);
      setVoiceStatus('Listening to you...');
      startListening();
    };

    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMicError('Speech recognition is not supported in this browser. You can select any question below.');
      setVoiceStatus('Speech input unavailable');
      return;
    }

    try {
      setMicError(null);
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceStatus('Listening to your voice... Speak anytime');
      };

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };

      recognition.onend = () => {
        setIsListening(false);
        setVoiceStatus('Tap the microphone or choose a question below');
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setMicError('Microphone permission was denied. Tap any question below to test.');
        } else {
          setVoiceStatus('Microphone ready. Tap to speak.');
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      setIsListening(false);
      setMicError('Could not start microphone session.');
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsListening(false);
    setVoiceStatus('Microphone paused. Tap to resume.');
  };

  const handleSendSpoken = () => {
    if (transcript.trim()) {
      onSpeechTranscribed(transcript.trim());
      onClose();
    }
  };

  const handlePresetQuestion = (q: string) => {
    onSpeechTranscribed(q);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-900/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#FAF7F2] border border-[#D8C7A5] rounded-3xl p-6 sm:p-8 shadow-2xl text-center flex flex-col max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-forest-700 hover:text-forest-900 rounded-full hover:bg-cream-200 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream-200/80 border border-[#DDD6C7] text-[10.5px] uppercase tracking-widest text-[#8A6F3B] font-semibold mb-2">
            <Sparkles className="w-3 h-3 text-[#8A6F3B]" />
            <span>Interactive Voice Concierge</span>
          </div>
          <h2 className="font-serif text-3xl font-normal text-[#1B291E]">
            Speak with Victoria
          </h2>
          <p className="text-xs text-[#556358] mt-1 max-w-sm mx-auto">
            Hands-free voice inquiry for 2027 dates, package pricing, catering freedom, and tour scheduling.
          </p>
        </div>

        {/* Luxury Breathing Botanical Visualizer */}
        <div className="relative my-4 flex flex-col items-center justify-center py-6">
          {/* Animated Glow Rings */}
          <div
            className={`w-36 h-36 rounded-full flex items-center justify-center transition-all duration-700 relative ${
              isSpeakingAgent
                ? 'bg-amber-100/60 ring-8 ring-amber-200/50 scale-105'
                : isListening
                ? 'bg-emerald-100/60 ring-8 ring-emerald-200/50 scale-102'
                : 'bg-cream-100 ring-4 ring-[#DDD6C7]/50'
            }`}
          >
            {/* Outer pulsating wave */}
            <div
              className={`absolute inset-0 rounded-full border border-dashed transition-all duration-1000 ${
                isSpeakingAgent
                  ? 'border-amber-400 animate-spin-slow'
                  : isListening
                  ? 'border-emerald-500 animate-pulse'
                  : 'border-[#DDD6C7]'
              }`}
            />

            {/* Central Microphone / Speaker Trigger */}
            <button
              onClick={isListening ? stopListening : startListening}
              className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-md cursor-pointer ${
                isListening
                  ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-emerald-700/30 ring-4 ring-emerald-300'
                  : isSpeakingAgent
                  ? 'bg-[#8A6F3B] text-white shadow-amber-800/30'
                  : 'bg-[#1C3024] hover:bg-[#14241B] text-white'
              }`}
              title={isListening ? 'Tap to pause microphone' : 'Tap to speak'}
            >
              {isSpeakingAgent ? (
                <Volume2 className="w-8 h-8 animate-pulse text-amber-200" />
              ) : isListening ? (
                <Mic className="w-8 h-8 text-white animate-bounce" />
              ) : (
                <MicOff className="w-7 h-7 text-white/80" />
              )}
            </button>
          </div>

          {/* Sound Wave Bars */}
          <div className="h-10 flex items-center justify-center gap-1.5 mt-5">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={`w-1 rounded-full transition-all duration-150 ${
                  isSpeakingAgent
                    ? 'bg-[#8A6F3B]'
                    : isListening
                    ? 'bg-emerald-700'
                    : 'bg-[#DDD6C7]'
                }`}
                style={{
                  height:
                    isSpeakingAgent || isListening
                      ? `${Math.max(6, Math.sin(i * 0.5 + Date.now() / 150) * 28 + 12)}px`
                      : '6px',
                  animationDelay: `${i * 0.05}s`,
                }}
              />
            ))}
          </div>

          {/* Live Voice Status Tag */}
          <span className="text-xs font-medium text-[#1B291E] mt-2 block">
            {voiceStatus}
          </span>
        </div>

        {/* Error Fallback Banner if microphone blocked */}
        {micError && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2 my-2 text-left">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>{micError}</span>
          </div>
        )}

        {/* Live speech transcript bubble */}
        {transcript && (
          <div className="p-3.5 bg-white rounded-2xl border border-[#DDD6C7] text-xs text-[#1B291E] italic my-2 text-left shadow-2xs">
            <span className="text-[10px] uppercase font-semibold text-[#8A6F3B] not-italic block mb-0.5">
              You said:
            </span>
            “{transcript}”
          </div>
        )}

        {/* Submit Spoken Button */}
        {transcript && (
          <button
            onClick={handleSendSpoken}
            className="w-full py-2.5 px-4 mb-3 rounded-full bg-[#1C3024] hover:bg-[#14241B] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Send Question to Victoria →</span>
          </button>
        )}

        {/* Preset Questions for Quick Testing */}
        <div className="mt-3 pt-3 border-t border-[#DDD6C7] text-left">
          <span className="text-[11px] font-semibold text-[#738075] uppercase tracking-wider block mb-2">
            Or select a prompt to hear Victoria:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {[
              "What is your rain plan policy?",
              "How much is the Glasshouse Evening for 120 guests?",
              "Can we bring our own caterer & alcohol?",
              "Is September 18, 2027 open on the calendar?",
              "I want an intimate sunset wedding for 50 people.",
              "Look up my booking HH-4821",
            ].map((q, idx) => (
              <button
                key={idx}
                onClick={() => handlePresetQuestion(q)}
                className="text-left text-xs py-2 px-3 rounded-xl bg-white hover:bg-cream-100 text-[#1B291E] border border-[#DDD6C7] transition cursor-pointer truncate shadow-2xs"
              >
                “{q}”
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
