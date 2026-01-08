import { useEffect, useRef } from 'react';
import { supabase } from '../../utils/supabase/client';

interface WhiteboardProps {
  sessionId: string;
  userId: string;
}

export const Whiteboard = ({ sessionId, userId }: WhiteboardProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const channelRef = useRef<any>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const broadcastDrawingRef = useRef<((data: any) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    contextRef.current = ctx;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Set up drawing handlers
    const startDrawing = (e: MouseEvent | TouchEvent) => {
      isDrawingRef.current = true;
      const point = getPoint(e);
      ctx.beginPath();
      ctx.moveTo(point.x, point.y);
    };

    const draw = (e: MouseEvent | TouchEvent) => {
      if (!isDrawingRef.current) return;
      e.preventDefault();
      const point = getPoint(e);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();

      // Broadcast drawing to other participants
      if (broadcastDrawingRef.current) {
        broadcastDrawingRef.current({
          type: 'draw',
          x: point.x,
          y: point.y,
          isDrawing: true,
        });
      }
    };

    const stopDrawing = () => {
      if (isDrawingRef.current) {
        isDrawingRef.current = false;
        ctx.beginPath();
        if (broadcastDrawingRef.current) {
          broadcastDrawingRef.current({
            type: 'draw',
            isDrawing: false,
          });
        }
      }
    };

    const getPoint = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e instanceof MouseEvent) {
        return {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
      } else {
        const touch = e.touches[0];
        return {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top,
        };
      }
    };

    // Mouse events
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    // Touch events
    canvas.addEventListener('touchstart', startDrawing);
    canvas.addEventListener('touchmove', draw);
    canvas.addEventListener('touchend', stopDrawing);

    // Set up real-time collaboration
    const channel = supabase
      .channel(`whiteboard:${sessionId}`)
      .on('broadcast', { event: 'draw' }, (payload) => {
        const data = payload.payload;
        if (data.userId !== userId && data.x !== undefined && data.y !== undefined) {
          if (data.isDrawing) {
            if (!isDrawingRef.current) {
              ctx.beginPath();
            }
            ctx.lineTo(data.x, data.y);
            ctx.stroke();
          } else {
            ctx.beginPath();
          }
        }
      })
      .on('broadcast', { event: 'clear' }, () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      })
      .subscribe();

    channelRef.current = channel;

    // Store broadcast function for use in event handlers
    broadcastDrawingRef.current = (data: any) => {
      if (channel) {
        channel.send({
          type: 'broadcast',
          event: 'draw',
          payload: { ...data, userId, sessionId },
        });
      }
    };

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('mouseout', stopDrawing);
      canvas.removeEventListener('touchstart', startDrawing);
      canvas.removeEventListener('touchmove', draw);
      canvas.removeEventListener('touchend', stopDrawing);
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current);
      }
    };
  }, [sessionId, userId]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (channelRef.current) {
        channelRef.current.send({
          type: 'broadcast',
          event: 'clear',
          payload: { userId, sessionId },
        });
      }
    }
  };

  return (
    <div className="relative w-full h-full bg-white rounded-lg overflow-hidden">
      <div className="absolute top-2 right-2 z-10 flex gap-2">
        <button
          onClick={clearCanvas}
          className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded text-sm"
        >
          Clear
        </button>
      </div>
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-crosshair"
        style={{ touchAction: 'none' }}
      />
    </div>
  );
};
