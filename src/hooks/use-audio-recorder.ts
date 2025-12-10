'use client';

import { useState, useCallback, useRef } from 'react';

type RecordingStatus = 'idle' | 'recording' | 'stopped' | 'error';

export const useAudioRecorder = () => {
  const [recordingStatus, setRecordingStatus] = useState<RecordingStatus>('idle');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    if (recordingStatus === 'recording') return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setRecordingStatus('recording');
      setAudioUrl(null);
      audioChunksRef.current = [];
      
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        setRecordingStatus('stopped');
        stream.getTracks().forEach(track => track.stop());
      };
      
      recorder.onerror = () => {
        setRecordingStatus('error');
      }

      recorder.start();
    } catch (err) {
      console.error('Failed to start recording', err);
      setRecordingStatus('error');
    }
  }, [recordingStatus]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  }, []);
  
  const resetRecording = useCallback(() => {
    setRecordingStatus('idle');
    setAudioUrl(null);
    audioChunksRef.current = [];
    if(mediaRecorderRef.current) {
        mediaRecorderRef.current = null;
    }
  }, []);

  return { recordingStatus, startRecording, stopRecording, audioUrl, resetRecording };
};
