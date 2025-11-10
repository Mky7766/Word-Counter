import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Persistent Word Counter',
  description: 'Privacy Policy for Persistent Word Counter. We are committed to protecting your privacy. We do not collect or store your personal data.',
  keywords: 'privacy policy, word counter privacy, data protection',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">Privacy Policy</h1>
        <p className="text-lg text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
      </header>

      <div className="prose dark:prose-invert max-w-none space-y-6 text-muted-foreground">
        <p>
          Welcome to Persistent Word Counter ("we", "our", "us"). We are committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by Persistent Word Counter.
        </p>

        <h2 className="text-2xl font-semibold">Information We Collect</h2>
        <p>
          Our service is designed to be simple and privacy-focused. We do not require you to create an account or provide any personal information to use our basic features.
        </p>
        <p>
          The text you type into the word counter and your activity log (word count, character count, and timestamps) are stored locally in your web browser's `localStorage`. This data is stored on your device and is not transmitted to our servers. You have full control over this data and can clear it at any time using the "Clear All" or "Clear Activity" buttons.
        </p>

        <h2 className="text-2xl font-semibold">How We Use Your Information</h2>
        <p>
          The data stored in your browser's `localStorage` is used solely to provide the core functionality of the Persistent Word Counter, which includes:
        </p>
        <ul>
          <li>Automatically saving your text so you don't lose your work between sessions.</li>
          <li>Maintaining an activity log of your writing progress.</li>
        </ul>
        <p>
          We do not access, analyze, or share this locally stored data for any other purpose.
        </p>

        <h2 className="text-2xl font-semibold">Cookies</h2>
        <p>
          We do not use cookies for tracking or advertising purposes. The only data storage mechanism we use is `localStorage` as described above, which is essential for the application's functionality.
        </p>

        <h2 className="text-2xl font-semibold">Third-Party Services</h2>
        <p>
          We do not integrate with any third-party services that would collect your personal information.
        </p>

        <h2 className="text-2xl font-semibold">Changes to This Privacy Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
        </p>

        <h2 className="text-2xl font-semibold">Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us through the information provided on our About Us page.
        </p>
      </div>
    </div>
  );
}
