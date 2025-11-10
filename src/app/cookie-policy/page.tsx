import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy - Persistent Word Counter',
  description: 'This page outlines the cookie policy for Persistent Word Counter. We use localStorage for essential functionality, not traditional cookies for tracking.',
  keywords: 'cookie policy, word counter cookies, localstorage, privacy',
};

export default function CookiePolicyPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">Cookie Policy</h1>
        <p className="text-lg text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
      </header>

      <div className="prose dark:prose-invert max-w-none space-y-6 text-muted-foreground">
        <h2 className="text-2xl font-semibold">What are cookies?</h2>
        <p>
          This Cookie Policy explains what cookies are and how we use them. For the purpose of our service, "cookies" can also refer to other local storage technologies like your browser's `localStorage`.
        </p>

        <h2 className="text-2xl font-semibold">How we use "cookies" (`localStorage`)</h2>
        <p>
          Persistent Word Counter does not use traditional HTTP cookies. However, we do use your browser's `localStorage` technology, which is essential for the functionality of our application.
        </p>
        <p>
          We use `localStorage` for the following purposes:
        </p>
        <ul>
          <li>
            <strong>Essential Functionality:</strong> We store the text you enter into the word counter in `localStorage`. This is the "persistent" feature of our tool, allowing your text to be automatically saved in your browser so that you do not lose your work if you close the tab or browser.
          </li>
          <li>
            <strong>Activity Log:</strong> We also store a log of your writing activity (word counts and timestamps) to help you track your progress. This data is also stored in `localStorage`.
          </li>
        </ul>
        <p>
          This data is stored exclusively on your own device and is never sent to our servers. We do not have access to it.
        </p>

        <h2 className="text-2xl font-semibold">Your Choices</h2>
        <p>
          Since `localStorage` is essential for the auto-saving feature of our tool, it cannot be disabled without breaking the core functionality. However, you have full control over this data. You can clear all stored text and activity logs at any time by using the "Clear All" button within the application. You can also clear your browser's site data through your browser settings to remove all locally stored information.
        </p>

        <h2 className="text-2xl font-semibold">More Information</h2>
        <p>
          If you have any questions about our use of local storage, please contact us.
        </p>
      </div>
    </div>
  );
}
