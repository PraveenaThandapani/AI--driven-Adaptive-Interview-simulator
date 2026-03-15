import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Send, StopCircle, PlayCircle, Loader, Trophy } from 'lucide-react';

// Mock list of questions for frontend testing
const MOCK_QUESTIONS = [
  { id: 1, text: "Can you explain the main advantages of using Spring Boot over standard Spring?", type: "Technical" },
  { id: 2, text: "How does React's Virtual DOM improve application performance?", type: "Technical" },
  { id: 3, text: "Tell me about a time you had to resolve a conflict within your team.", type: "HR" }
];

const InterviewRoom = () => {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interviewComplete, setInterviewComplete] = useState(false);
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const currentQuestion = MOCK_QUESTIONS[currentQuestionIndex];

  // Text-to-Speech for AI Questions
  const speakQuestion = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Clear queue
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Try to find a good English voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => v.lang.includes('en-') && v.name.includes('Female')) || voices[0];
      if (preferredVoice) utterance.voice = preferredVoice;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    if (!interviewComplete && currentQuestion) {
      // Small delay before speaking the next question
      const timer = setTimeout(() => {
        speakQuestion(currentQuestion.text);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentQuestionIndex, interviewComplete]);

  // Audio Recording (Mocking Whisper STT for now)
  const startRecording = async () => {
    setTranscript('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = handleAudioUpload;
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access is required for the interview.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      // Stop all mic tracks
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const handleAudioUpload = async () => {
    setIsProcessing(true);
    
    // In a real app, we would send the audioBlob to the backend Whisper endpoint
    // const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
    // const formData = new FormData();
    // formData.append('audio', audioBlob);
    // const sttResponse = await api.post('/api/transcribe', formData);
    // setTranscript(sttResponse.data.text);

    // Mock STT processing delay
    setTimeout(() => {
      setTranscript("This is a simulated transcript of what the user just said answering the question.");
      setIsProcessing(false);
    }, 1500);
  };

  const submitAnswer = () => {
    setIsProcessing(true);
    
    // In a real app, send answer to backend for evaluation
    // await api.post('/api/evaluate-answer', { questionId: currentQuestion.id, answer: transcript });

    setTimeout(() => {
      setIsProcessing(false);
      setTranscript('');
      
      if (currentQuestionIndex < MOCK_QUESTIONS.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setInterviewComplete(true);
        window.speechSynthesis.cancel();
      }
    }, 1000);
  };

  if (interviewComplete) {
    return (
      <div className="text-center py-5">
        <div className="card glass-card border-0 p-5 mx-auto shadow" style={{ maxWidth: '600px' }}>
          <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
            <Trophy size={40} />
          </div>
          <h2 className="fw-bold mb-3">Interview Complete!</h2>
          <p className="lead text-muted mb-4">Great job. We process your answers to generate a comprehensive learning report.</p>
          <button 
            onClick={() => navigate('/interview/review/new')} 
            className="btn btn-primary btn-lg fw-bold w-100"
          >
            View My Feedback Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="row justify-content-center h-100">
      <div className="col-12 col-lg-8">
        
        {/* Header Progress */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0">Live Interview Session</h4>
          <span className="badge bg-primary fs-6 px-3 py-2 rounded-pill">
            Question {currentQuestionIndex + 1} of {MOCK_QUESTIONS.length}
          </span>
        </div>

        <div className="card glass-card border-0 p-0 shadow-sm overflow-hidden mb-4">
          {/* AI Avatar Area */}
          <div className="bg-dark text-center py-5 position-relative" style={{ background: 'linear-gradient(180deg, rgba(33,37,41,1) 0%, rgba(20,136,204,0.3) 100%)' }}>
            
            <div className={`interview-avatar-container bg-white d-flex align-items-center justify-content-center ${isSpeaking ? 'speaking' : ''}`}>
              <img 
                src="https://api.dicebear.com/7.x/bottts/svg?seed=InterviewerBot&backgroundColor=transparent" 
                alt="AI Interviewer" 
                style={{ width: '120px', height: '120px' }}
              />
            </div>
            
            <div className="mt-4 px-4 text-white">
              <span className="badge bg-info text-dark mb-2 px-3">{currentQuestion.type} Question</span>
              <h3 className="fw-medium lh-base">
                "{currentQuestion.text}"
              </h3>
            </div>
            
            {/* Replay Question Audio Button */}
            <button 
              className="btn btn-sm btn-outline-light position-absolute bottom-0 end-0 m-3 d-flex align-items-center gap-1"
              onClick={() => speakQuestion(currentQuestion.text)}
              disabled={isSpeaking}
            >
              <PlayCircle size={16} /> Replay Audio
            </button>
          </div>

          {/* User Interaction Area */}
          <div className="p-4 bg-white">
            <h5 className="fw-bold mb-3">Your Answer</h5>
            
            {/* Recording Controls */}
            <div className="d-flex justify-content-center gap-3 mb-4">
              {!isRecording ? (
                <button 
                  onClick={startRecording}
                  disabled={isProcessing || isSpeaking}
                  className="btn btn-danger rounded-circle p-4 shadow-sm"
                  style={{ width: '80px', height: '80px' }}
                >
                  <Mic size={32} />
                </button>
              ) : (
                <button 
                  onClick={stopRecording}
                  className="btn btn-outline-danger rounded-circle p-4 shadow heartbeat"
                  style={{ width: '80px', height: '80px' }}
                >
                  <StopCircle size={32} />
                </button>
              )}
            </div>

            {isRecording && (
              <div className="text-center text-danger fw-bold mb-3 d-flex align-items-center justify-content-center gap-2">
                <span className="recording-indicator"></span> Recording...
              </div>
            )}

            {isProcessing && (
              <div className="text-center text-primary fw-bold mb-3 d-flex align-items-center justify-content-center gap-2">
                <Loader size={20} className="spin" /> Processing audio...
              </div>
            )}

            {/* Editable Transcript Area */}
            <div className="form-group mb-4">
              <label className="text-muted small mb-2 d-flex justify-content-between">
                <span>Transcript (You can edit before submitting)</span>
                {transcript && <span className="text-success">✔ Ready to submit</span>}
              </label>
              <textarea 
                className="form-control bg-light" 
                rows="4" 
                placeholder="Your voice answer will appear here, or you can type your answer directly..."
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                disabled={isRecording || isProcessing}
              ></textarea>
            </div>

            {/* Actions */}
            <div className="d-flex justify-content-between">
              <button 
                className="btn btn-outline-secondary fw-medium"
                onClick={() => {
                  if(window.confirm('Are you sure you want to end the interview early?')) {
                    setInterviewComplete(true);
                  }
                }}
              >
                End Interview
              </button>
              
              <button 
                className="btn btn-primary fw-bold d-flex align-items-center gap-2 px-4 shadow-sm"
                onClick={submitAnswer}
                disabled={!transcript.trim() || isRecording || isProcessing}
              >
                Submit Answer <Send size={18} />
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default InterviewRoom;
