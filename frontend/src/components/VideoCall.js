import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';

const VideoCall = ({ currentUser, otherUser, onEndCall }) => {
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const socketRef = useRef(null);

  const configuration = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      {
        urls: 'turn:openrelay.metered.ca:80',
        username: 'openrelayproject',
        credential: 'openrelayproject'
      }
    ]
  };

  useEffect(() => {
    // Initialize socket
    socketRef.current = io('http://localhost:5000');
    socketRef.current.emit('user-join', currentUser.id);

    // Get local media stream
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then(stream => {
        setLocalStream(stream);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      })
      .catch(error => {
        console.error('Error accessing media devices:', error);
      });

    // Socket event listeners
    socketRef.current.on('incoming-call', async ({ from, signal, name }) => {
      if (window.confirm(`${name} is calling you. Accept?`)) {
        setIsCallActive(true);
        
        // Create peer connection
        const peerConnection = new RTCPeerConnection(configuration);
        peerConnectionRef.current = peerConnection;
        
        // Add local stream
        localStream.getTracks().forEach(track => {
          peerConnection.addTrack(track, localStream);
        });
        
        // Handle remote stream
        peerConnection.ontrack = (event) => {
          setRemoteStream(event.streams[0]);
          if (remoteVideoRef.current) {
            remoteVideoRef.current.srcObject = event.streams[0];
          }
        };
        
        // Handle ICE candidates
        peerConnection.onicecandidate = (event) => {
          if (event.candidate) {
            socketRef.current.emit('answer-call', {
              to: from,
              signal: event.candidate
            });
          }
        };
        
        // Set remote description
        await peerConnection.setRemoteDescription(new RTCSessionDescription(signal));
        
        // Create answer
        const answer = await peerConnection.createAnswer();
        await peerConnection.setLocalDescription(answer);
        
        socketRef.current.emit('answer-call', {
          to: from,
          signal: answer
        });
      } else {
        socketRef.current.emit('end-call', { to: from });
      }
    });
    
    socketRef.current.on('call-answered', ({ signal }) => {
      if (peerConnectionRef.current) {
        peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(signal));
      }
    });
    
    socketRef.current.on('call-ended', () => {
      endCall();
    });
    
    return () => {
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
      }
      socketRef.current.disconnect();
    };
  }, []);

  const startCall = async () => {
    setIsCallActive(true);
    
    const peerConnection = new RTCPeerConnection(configuration);
    peerConnectionRef.current = peerConnection;
    
    // Add local stream
    localStream.getTracks().forEach(track => {
      peerConnection.addTrack(track, localStream);
    });
    
    // Handle remote stream
    peerConnection.ontrack = (event) => {
      setRemoteStream(event.streams[0]);
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };
    
    // Handle ICE candidates
    peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        socketRef.current.emit('call-user', {
          to: otherUser.id,
          from: currentUser.id,
          signal: event.candidate,
          name: currentUser.name
        });
      }
    };
    
    // Create offer
    const offer = await peerConnection.createOffer();
    await peerConnection.setLocalDescription(offer);
    
    socketRef.current.emit('call-user', {
      to: otherUser.id,
      from: currentUser.id,
      signal: offer,
      name: currentUser.name
    });
  };
  
  const endCall = () => {
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
    }
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
    }
    socketRef.current.emit('end-call', { to: otherUser.id });
    onEndCall();
  };
  
  const toggleMute = () => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0];
      audioTrack.enabled = !audioTrack.enabled;
      setIsMuted(!audioTrack.enabled);
    }
  };
  
  const toggleVideo = () => {
    if (localStream) {
      const videoTrack = localStream.getVideoTracks()[0];
      videoTrack.enabled = !videoTrack.enabled;
      setIsVideoOff(!videoTrack.enabled);
    }
  };
  
  return (
    <div className="video-call-container">
      <div className="video-header">
        <h3>Video Call with {otherUser.name}</h3>
        <button onClick={endCall} className="end-call-btn">End Call</button>
      </div>
      
      <div className="video-grid">
        <div className="remote-video">
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className={!remoteStream ? 'placeholder' : ''}
          />
          {!remoteStream && <div className="video-placeholder">Waiting for participant...</div>}
        </div>
        
        <div className="local-video">
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
          />
          <div className="video-controls">
            <button onClick={toggleMute} className={isMuted ? 'active' : ''}>
              {isMuted ? 'Unmute' : 'Mute'}
            </button>
            <button onClick={toggleVideo} className={isVideoOff ? 'active' : ''}>
              {isVideoOff ? 'Start Video' : 'Stop Video'}
            </button>
          </div>
        </div>
      </div>
      
      {!isCallActive && (
        <div className="call-controls">
          <button onClick={startCall} className="start-call-btn">
            Start Video Call
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoCall;