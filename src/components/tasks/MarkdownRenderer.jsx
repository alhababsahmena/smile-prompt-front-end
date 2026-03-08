// components/tasks/MarkdownRenderer.jsx
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import remarkGfm from 'remark-gfm';

const MarkdownRenderer = ({ markdown }) => (
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "");
      return !inline && match ? (
        <SyntaxHighlighter style={atomDark} language={match[1]} showLineNumbers>
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
      ) : (
          <code className="px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-700" {...props}>
            {children}
          </code>
      );
    },
      h1: ({ children }) => <h1 className="text-2xl font-bold mb-4 mt-6">{children}</h1>,
      h2: ({ children }) => <h2 className="text-xl font-bold mb-3 mt-5">{children}</h2>,
      h3: ({ children }) => <h3 className="text-lg font-bold mb-2 mt-4">{children}</h3>,
      h4: ({ children }) => <h4 className="text-base font-bold mb-2 mt-3">{children}</h4>,
      p: ({ children }) => <p className="mb-4 text-gray-800 dark:text-gray-200">{children}</p>,
      ul: ({ children }) => <ul className="list-disc ml-6 mb-4 space-y-1">{children}</ul>,
      ol: ({ children }) => <ol className="list-decimal ml-6 mb-4 space-y-1">{children}</ol>,
      li: ({ children }) => <li className="text-gray-800 dark:text-gray-200">{children}</li>,
      blockquote: ({ children }) => (
        <blockquote className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 my-4 italic">
          {children}
        </blockquote>
      ),
      a: ({ href, children }) => (
        <a href={href} className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      ),
      table: ({ children }) => (
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            {children}
          </table>
        </div>
      ),
      thead: ({ children }) => <thead className="bg-gray-50 dark:bg-gray-800">{children}</thead>,
      th: ({ children }) => (
        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          {children}
        </th>
      ),
      td: ({ children }) => <td className="px-6 py-4 whitespace-nowrap text-gray-800 dark:text-gray-200">{children}</td>,
      tr: ({ children }) => <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">{children}</tr>,
      hr: () => <hr className="my-4 border-gray-200 dark:border-gray-700" />,
  }}>
    {markdown}
  </ReactMarkdown>
);

export default MarkdownRenderer;