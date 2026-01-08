import { useState, useEffect, useRef, useCallback } from 'react';
import { supabase } from '../utils/supabase/client';

interface UseWebRTCOptions {
  sessionId: string;
  userId: string;
  onRemoteStream?: (stream: MediaStream) => void;
}

export const useWebRTC = ({ sessionId, userId, onRemoteStream }: UseWebRTCOptions) => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (localStream && localVideoRef.current) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    if (remoteStream && remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);
  const channelRef = useRef<any>(null);

  const iceServers = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
    ],
  };

  const initializeConnection = useCallback(async () => {
    try {
      // Get user media
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      
      setLocalStream(stream);

      // Create peer connection
      const pc = new RTCPeerConnection(iceServers);
      peerConnectionRef.current = pc;

      // Add local tracks
      stream.getTracks().forEach(track => {
        pc.addTrack(track, stream);
      });

      // Handle remote stream
      pc.ontrack = (event) => {
        const remoteStream = event.streams[0];
        setRemoteStream(remoteStream);
        if (onRemoteStream) {
          onRemoteStream(remoteStream);
        }
      };

      // Handle ICE candidates
      pc.onicecandidate = async (event) => {
        if (event.candidate) {
          await sendSignal('ice-candidate', {
            candidate: event.candidate,
            sessionId,
            userId,
          });
        }
      };

      // Handle connection state
      pc.onconnectionstatechange = () => {
        setIsConnected(pc.connectionState === 'connected');
      };

      // Set up signaling channel
      await setupSignaling(pc);

      // Create offer if initiator
      const isInitiator = await checkIfInitiator();
      if (isInitiator) {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        await sendSignal('offer', {
          offer,
          sessionId,
          userId,
        });
      }
    } catch (error) {
      console.error('Error initializing WebRTC:', error);
      throw error;
    }
  }, [sessionId, userId, onRemoteStream]);

  const setupSignaling = async (pc: RTCPeerConnection) => {
    const channel = supabase
      .channel(`webrtc:${sessionId}`)
      .on('broadcast', { event: 'offer' }, async (payload) => {
        const data = payload.payload;
        if (data.userId !== userId && data.offer) {
          try {
            await pc.setRemoteDescription(new RTCSessionDescription(data.offer));
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            await sendSignal('answer', {
              answer,
              sessionId,
              userId,
            });
          } catch (error) {
            console.error('Error handling offer:', error);
          }
        }
      })
      .on('broadcast', { event: 'answer' }, async (payload) => {
        const data = payload.payload;
        if (data.userId !== userId && data.answer) {
          try {
            await pc.setRemoteDescription(new RTCSessionDescription(data.answer));
          } catch (error) {
            console.error('Error handling answer:', error);
          }
        }
      })
      .on('broadcast', { event: 'ice-candidate' }, async (payload) => {
        const data = payload.payload;
        if (data.userId !== userId && data.candidate) {
          try {
            await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
          } catch (error) {
            console.error('Error handling ICE candidate:', error);
          }
        }
      })
      .subscribe();

    channelRef.current = channel;
  };

  const sendSignal = async (event: string, data: any) => {
    if (channelRef.current) {
      await channelRef.current.send({
        type: 'broadcast',
        event,
        payload: { ...data, timestamp: Date.now() },
      });
    }
  };

  const checkIfInitiator = async (): Promise<boolean> => {
    // Simple logic: first user to join is initiator
    // In production, you might want to use a more sophisticated approach
    return true;
  };

  const toggleVideo = useCallback(() => {
    if (localStream) {
      const videoTrack = localStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoEnabled(videoTrack.enabled);
      }
    }
  }, [localStream]);

  const toggleAudio = useCallback(() => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioEnabled(audioTrack.enabled);
      }
    }
  }, [localStream]);

  const endCall = useCallback(() => {
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
      setLocalStream(null);
    }
    if (remoteStream) {
      remoteStream.getTracks().forEach(track => track.stop());
      setRemoteStream(null);
    }
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }
    if (channelRef.current) {
      supabase.removeChannel(channelRef.current);
      channelRef.current = null;
    }
    setIsConnected(false);
  }, [localStream, remoteStream]);

  useEffect(() => {
    return () => {
      endCall();
    };
  }, [endCall]);

  return {
    localStream,
    remoteStream,
    isConnected,
    isVideoEnabled,
    isAudioEnabled,
    localVideoRef,
    remoteVideoRef,
    initializeConnection,
    toggleVideo,
    toggleAudio,
    endCall,
  };
};
