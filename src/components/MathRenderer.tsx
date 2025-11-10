import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

interface MathRendererProps {
  content: string;
  className?: string;
}

/**
 * Component that renders text with LaTeX math expressions.
 * Supports both inline math ($...$) and block math ($$...$$).
 */
const MathRenderer: React.FC<MathRendererProps> = ({ content, className = '' }) => {
  // Pattern to match LaTeX expressions:
  // - Block math: $$...$$ (multiline)
  // - Inline math: $...$ (single line, not $$)
  const blockMathRegex = /\$\$([\s\S]*?)\$\$/g;
  const inlineMathRegex = /\$([^$\n]+?)\$/g;

  const renderContent = () => {
    if (!content) return null;

    // First, extract block math expressions
    const parts: Array<{ type: 'text' | 'inline' | 'block'; content: string }> = [];
    let lastIndex = 0;
    let match;

    // Process block math first ($$...$$)
    while ((match = blockMathRegex.exec(content)) !== null) {
      // Add text before the match
      if (match.index > lastIndex) {
        const textBefore = content.substring(lastIndex, match.index);
        if (textBefore) {
          parts.push({ type: 'text', content: textBefore });
        }
      }
      // Add the block math
      parts.push({ type: 'block', content: match[1] });
      lastIndex = blockMathRegex.lastIndex;
    }

    // Add remaining text after last block math
    if (lastIndex < content.length) {
      const remainingText = content.substring(lastIndex);
      if (remainingText) {
        parts.push({ type: 'text', content: remainingText });
      }
    }

    // If no block math found, use original content
    if (parts.length === 0) {
      parts.push({ type: 'text', content });
    }

    // Now process inline math in text parts
    const finalParts: React.ReactNode[] = [];
    
    parts.forEach((part) => {
      if (part.type === 'block') {
        finalParts.push(
          <BlockMath key={`block-${finalParts.length}`} math={part.content} />
        );
      } else {
        // Process inline math in text
        const textParts: React.ReactNode[] = [];
        let textLastIndex = 0;
        // Create a new regex instance for each text part to avoid state issues
        const inlineRegex = /\$([^$\n]+?)\$/g;
        let inlineMatch;

        while ((inlineMatch = inlineRegex.exec(part.content)) !== null) {
          // Add text before the match
          if (inlineMatch.index > textLastIndex) {
            const textBefore = part.content.substring(textLastIndex, inlineMatch.index);
            if (textBefore) {
              textParts.push(textBefore);
            }
          }
          // Add the inline math
          textParts.push(
            <InlineMath key={`inline-${textParts.length}`} math={inlineMatch[1].trim()} />
          );
          textLastIndex = inlineRegex.lastIndex;
        }

        // Add remaining text
        if (textLastIndex < part.content.length) {
          const remainingText = part.content.substring(textLastIndex);
          if (remainingText) {
            textParts.push(remainingText);
          }
        }

        // If no inline math found, just add the text
        if (textParts.length === 0) {
          textParts.push(part.content);
        }

        finalParts.push(
          <span key={`text-${finalParts.length}`}>{textParts}</span>
        );
      }
    });

    return <>{finalParts}</>;
  };

  return <div className={className}>{renderContent()}</div>;
};

export default MathRenderer;

