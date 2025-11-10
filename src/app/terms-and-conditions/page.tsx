import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions - Persistent Word Counter',
  description: 'Terms and Conditions for using Persistent Word Counter. By using our service, you agree to these terms.',
  keywords: 'terms and conditions, word counter terms, terms of service',
};

export default function TermsAndConditionsPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">Terms and Conditions</h1>
        <p className="text-lg text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
      </header>

      <div className="prose dark:prose-invert max-w-none space-y-6 text-muted-foreground">
        <p>
          Please read these terms and conditions carefully before using Our Service.
        </p>

        <h2 className="text-2xl font-semibold">Interpretation and Definitions</h2>
        <p>
          The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
        </p>

        <h2 className="text-2xl font-semibold">Acknowledgment</h2>
        <p>
          These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.
        </p>
        <p>
          By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.
        </p>

        <h2 className="text-2xl font-semibold">Use of the Service</h2>
        <p>
          Persistent Word Counter is provided "as is" for your personal and commercial use. You are responsible for any text or content you input into the tool. The data is stored locally on your device, and we are not responsible for any loss of data.
        </p>

        <h2 className="text-2xl font-semibold">Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law, in no event shall Persistent Word Counter or its creator be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy) arising out of or in any way related to the use of or inability to use the Service.
        </p>

        <h2 className="text-2xl font-semibold">"AS IS" and "AS AVAILABLE" Disclaimer</h2>
        <p>
          The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. We provide no warranty that the Service will meet Your requirements, achieve any intended results, be compatible or work with any other software, applications, systems or services, operate without interruption, meet any performance or reliability standards or be error free.
        </p>
        
        <h2 className="text-2xl font-semibold">Governing Law</h2>
        <p>
          The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of the Service.
        </p>

        <h2 className="text-2xl font-semibold">Changes to These Terms and Conditions</h2>
        <p>
          We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. We will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at Our sole discretion.
        </p>

        <h2 className="text-2xl font-semibold">Contact Us</h2>
        <p>
          If you have any questions about these Terms and Conditions, You can contact us.
        </p>
      </div>
    </div>
  );
}
