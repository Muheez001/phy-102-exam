import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'My Google AI Studio App',
  description: 'My Google AI Studio App',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var targets = [typeof window !== 'undefined' ? window : null, typeof self !== 'undefined' ? self : null, typeof globalThis !== 'undefined' ? globalThis : null];
                  targets.forEach(function(target) {
                    if (!target) return;
                    var originalFetch = target.fetch;
                    var currentFetch = originalFetch;
                    try {
                      Object.defineProperty(target, 'fetch', {
                        get: function() {
                          return currentFetch;
                        },
                        set: function(val) {
                          currentFetch = val;
                        },
                        configurable: true,
                        enumerable: true
                      });
                    } catch (err) {
                      try {
                        target.fetch = originalFetch;
                      } catch (assignErr) {}
                    }
                  });
                } catch (e) {
                  console.warn('Fetch setter patch failed:', e);
                }
              })();
            `
          }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
