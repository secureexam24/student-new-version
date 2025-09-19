import { useEffect, useRef, useCallback } from 'react';
import { useToast } from './use-toast';

interface UseExamSecurityProps {
  onViolation: () => void;
  isActive: boolean;
}

export const useExamSecurity = ({ onViolation, isActive }: UseExamSecurityProps) => {
  const { toast } = useToast();
  const violationCount = useRef(0);
  const warningTimeout = useRef<NodeJS.Timeout | null>(null);

  // Disable all keyboard shortcuts and dangerous keys
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!isActive) return;

    console.log(`Key pressed: ${event.key}, Ctrl: ${event.ctrlKey}, Alt: ${event.altKey}, Meta: ${event.metaKey}`);

    // Allow only specific keys for exam navigation
    const allowedKeys = [
      'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
      'Tab', 'Enter', 'Space', 'Escape',
      '1', '2', '3', '4', '5', '6', '7', '8', '9', '0',
      'a', 'b', 'c', 'd', 'A', 'B', 'C', 'D',
      'Backspace', 'Delete'
    ];

    // Block all Ctrl/Cmd combinations
    if (event.ctrlKey || event.metaKey || event.altKey) {
      console.log('Ctrl/Alt/Meta key combination detected');
      event.preventDefault();
      event.stopPropagation();
      handleViolation('Keyboard shortcut detected');
      return;
    }

    // Block function keys
    if (event.key.startsWith('F') && event.key.length <= 3) {
      event.preventDefault();
      event.stopPropagation();
      handleViolation('Function key detected');
      return;
    }

    // Block other dangerous keys
    const dangerousKeys = [
      'PrintScreen', 'ScrollLock', 'Pause', 'Insert',
      'Home', 'End', 'PageUp', 'PageDown',
      'ContextMenu'
    ];

    if (dangerousKeys.includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      handleViolation('Restricted key detected');
      return;
    }

    // Allow only specific keys
    if (!allowedKeys.includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      handleViolation('Unauthorized key detected');
      return;
    }
  }, [isActive]);

  // Disable right-click context menu
  const handleContextMenu = useCallback((event: MouseEvent) => {
    if (!isActive) return;
    console.log('Right-click detected');
    event.preventDefault();
    event.stopPropagation();
    handleViolation('Right-click menu detected');
  }, [isActive]);

  // Disable text selection
  const handleSelectStart = useCallback((event: Event) => {
    if (!isActive) return;
    event.preventDefault();
    event.stopPropagation();
    handleViolation('Text selection detected');
  }, [isActive]);

  // Disable drag and drop
  const handleDragStart = useCallback((event: DragEvent) => {
    if (!isActive) return;
    event.preventDefault();
    event.stopPropagation();
    handleViolation('Drag operation detected');
  }, [isActive]);

  // Enhanced visibility change detection
  const handleVisibilityChange = useCallback(() => {
    if (!isActive) return;
    
    console.log(`Visibility changed: hidden=${document.hidden}`);
    if (document.hidden) {
      handleViolation('Tab switch detected');
    }
  }, [isActive]);

  // Window focus/blur detection
  const handleWindowBlur = useCallback(() => {
    if (!isActive) return;
    console.log('Window blur detected');
    handleViolation('Window focus lost');
  }, [isActive]);

  // Detect developer tools opening
  const detectDevTools = useCallback(() => {
    if (!isActive) return;

    const threshold = 160;
    const widthThreshold = window.outerWidth - window.innerWidth > threshold;
    const heightThreshold = window.outerHeight - window.innerHeight > threshold;

    if (widthThreshold || heightThreshold) {
      handleViolation('Developer tools detected');
    }
  }, [isActive]);

  // Handle violations with progressive warnings
  const handleViolation = useCallback((violationType: string) => {
    console.log(`Security violation detected: ${violationType}, count: ${violationCount.current + 1}`);
    violationCount.current += 1;
    
    // Clear any existing warning timeout
    if (warningTimeout.current) {
      clearTimeout(warningTimeout.current);
    }

    if (violationCount.current === 1) {
      console.log('First violation - showing warning');
      toast({
        title: "Security Warning",
        description: `${violationType}. This is your first warning. Any further violations will auto-submit your exam.`,
        variant: "destructive"
      });
    } else if (violationCount.current === 2) {
      console.log('Second violation - showing final warning');
      toast({
        title: "Final Warning",
        description: `${violationType}. This is your final warning. One more violation will auto-submit your exam.`,
        variant: "destructive"
      });
    } else {
      // Third violation - auto-submit
      console.log('Third violation - triggering auto-submit');
      toast({
        title: "Exam Auto-Submitted",
        description: `Multiple security violations detected. Your exam has been automatically submitted.`,
        variant: "destructive"
      });
      onViolation();
      return;
    }

    // Set timeout to reset violation count after 30 seconds of good behavior
    warningTimeout.current = setTimeout(() => {
      violationCount.current = Math.max(0, violationCount.current - 1);
    }, 30000);
  }, [toast, onViolation]);

  // Disable copy, paste, and other clipboard operations
  const handleCopy = useCallback((event: ClipboardEvent) => {
    if (!isActive) return;
    event.preventDefault();
    event.stopPropagation();
    handleViolation('Copy operation detected');
  }, [isActive]);

  const handlePaste = useCallback((event: ClipboardEvent) => {
    if (!isActive) return;
    event.preventDefault();
    event.stopPropagation();
    handleViolation('Paste operation detected');
  }, [isActive]);

  const handleCut = useCallback((event: ClipboardEvent) => {
    if (!isActive) return;
    event.preventDefault();
    event.stopPropagation();
    handleViolation('Cut operation detected');
  }, [isActive]);

  // Set up all event listeners
  useEffect(() => {
    if (!isActive) return;

    // Keyboard events
    document.addEventListener('keydown', handleKeyDown, { capture: true });
    
    // Mouse events
    document.addEventListener('contextmenu', handleContextMenu, { capture: true });
    document.addEventListener('selectstart', handleSelectStart, { capture: true });
    document.addEventListener('dragstart', handleDragStart, { capture: true });
    
    // Clipboard events
    document.addEventListener('copy', handleCopy, { capture: true });
    document.addEventListener('paste', handlePaste, { capture: true });
    document.addEventListener('cut', handleCut, { capture: true });
    
    // Visibility and focus events
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    
    // Developer tools detection
    const devToolsInterval = setInterval(detectDevTools, 1000);

    // Cleanup function
    return () => {
      document.removeEventListener('keydown', handleKeyDown, { capture: true });
      document.removeEventListener('contextmenu', handleContextMenu, { capture: true });
      document.removeEventListener('selectstart', handleSelectStart, { capture: true });
      document.removeEventListener('dragstart', handleDragStart, { capture: true });
      document.removeEventListener('copy', handleCopy, { capture: true });
      document.removeEventListener('paste', handlePaste, { capture: true });
      document.removeEventListener('cut', handleCut, { capture: true });
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      clearInterval(devToolsInterval);
      
      if (warningTimeout.current) {
        clearTimeout(warningTimeout.current);
      }
    };
  }, [
    isActive,
    handleKeyDown,
    handleContextMenu,
    handleSelectStart,
    handleDragStart,
    handleCopy,
    handlePaste,
    handleCut,
    handleVisibilityChange,
    handleWindowBlur,
    detectDevTools
  ]);

  // Reset violation count when exam becomes inactive
  useEffect(() => {
    if (!isActive) {
      violationCount.current = 0;
      if (warningTimeout.current) {
        clearTimeout(warningTimeout.current);
        warningTimeout.current = null;
      }
    }
  }, [isActive]);

  return {
    violationCount: violationCount.current
  };
};
