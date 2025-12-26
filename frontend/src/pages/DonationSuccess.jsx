import { CheckCircle, Heart, Home, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const DonationSuccess = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full" data-testid="donation-success-page">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 md:p-12 text-center border border-amber-500/20 shadow-2xl">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <CheckCircle className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Thank You!
            </h1>
            <p className="text-xl text-amber-400 font-semibold mb-2">
              Your Donation Was Successful
            </p>
          </div>

          {/* Message */}
          <div className="bg-gray-900/50 rounded-lg p-6 mb-8">
            <p className="text-gray-300 text-lg leading-relaxed">
              Your generous gift is making a difference in our ministry and community. 
              God bless you for your faithfulness and support.
            </p>
            <div className="mt-4 p-4 bg-blue-900/20 rounded-lg border border-blue-500/30">
              <p className="text-blue-300 italic">
                "Give, and it will be given to you. A good measure, pressed down, shaken together 
                and running over, will be poured into your lap." - Luke 6:38
              </p>
            </div>
          </div>

          {/* What's Next */}
          <div className="mb-8 text-left">
            <h2 className="text-2xl font-bold text-white mb-4 text-center">
              What Happens Next?
            </h2>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span>A receipt will be sent to your email (if provided)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Your donation will be used for ministry operations and community outreach</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span>We'll remember you in our prayers</span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-gray-900 font-semibold" data-testid="home-button">
                <Home className="w-5 h-5 mr-2" />
                Go to Home
              </Button>
            </Link>
            <Link to="/prayer">
              <Button className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold" data-testid="prayer-button">
                <Heart className="w-5 h-5 mr-2" />
                Submit Prayer Request
              </Button>
            </Link>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-8 border-t border-gray-700">
            <p className="text-gray-400 text-sm">
              For any questions about your donation, please contact us at the phone numbers 
              listed on our Contact page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationSuccess;