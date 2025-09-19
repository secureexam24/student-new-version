import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Shield, Lock, Eye, Mouse, Keyboard } from 'lucide-react';

interface ExamSecurityWarningProps {
  onAccept: () => void;
  onDecline: () => void;
}

const ExamSecurityWarning: React.FC<ExamSecurityWarningProps> = ({ onAccept, onDecline }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="max-w-4xl w-full shadow-2xl border-red-200">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Shield className="h-16 w-16 text-red-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Proctored Exam Security Notice
            </h1>
            <p className="text-lg text-gray-600">
              This exam is monitored with advanced security measures to ensure academic integrity.
            </p>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-red-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-red-800 mb-2">
                  Important Security Information
                </h3>
                <p className="text-red-700">
                  By proceeding with this exam, you acknowledge that the following security measures will be active:
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Security Measures</h3>
              
              <div className="flex items-start gap-3">
                <Keyboard className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-gray-900">Keyboard Restrictions</h4>
                  <p className="text-sm text-gray-600">All keyboard shortcuts (Ctrl+C, Ctrl+V, F12, etc.) are disabled</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mouse className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-gray-900">Mouse Restrictions</h4>
                  <p className="text-sm text-gray-600">Right-click context menu and text selection are disabled</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Eye className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-gray-900">Tab Monitoring</h4>
                  <p className="text-sm text-gray-600">Tab switching and window focus are continuously monitored</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-gray-900">Developer Tools</h4>
                  <p className="text-sm text-gray-600">Opening developer tools will trigger auto-submission</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">What Happens If You Violate</h3>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-medium text-yellow-800 mb-2">First Violation</h4>
                <p className="text-sm text-yellow-700">You will receive a warning notification</p>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <h4 className="font-medium text-orange-800 mb-2">Second Violation</h4>
                <p className="text-sm text-orange-700">You will receive a final warning</p>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-medium text-red-800 mb-2">Third Violation</h4>
                <p className="text-sm text-red-700">Your exam will be automatically submitted immediately</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Before You Start</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Ensure you have a stable internet connection</li>
              <li>• Close all other applications and browser tabs</li>
              <li>• Make sure you won't be interrupted during the exam</li>
              <li>• Have your student ID ready for verification if needed</li>
              <li>• The exam will automatically submit when time expires</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onDecline}
              variant="outline"
              size="lg"
              className="px-8"
            >
              Cancel Exam
            </Button>
            <Button
              onClick={onAccept}
              size="lg"
              className="px-8 bg-red-600 hover:bg-red-700"
            >
              I Understand, Start Exam
            </Button>
          </div>

          <p className="text-xs text-gray-500 text-center mt-6">
            By clicking "I Understand, Start Exam", you agree to abide by the security measures and exam policies.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExamSecurityWarning;
