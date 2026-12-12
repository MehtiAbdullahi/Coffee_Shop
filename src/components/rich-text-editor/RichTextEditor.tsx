"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { useEffect } from "react";

interface RichTextEditorProps {
  content?: string;
  onChange?: (content: string) => void;
}

export default function RichTextEditor({
  content = "",
  onChange,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],

    content,

    immediatelyRender: false,

    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) return null;

  const buttonClass = (active: boolean) =>
    `rounded px-3 py-2 text-sm transition hover:bg-gray-200 ${
      active ? "bg-gray-200 text-blue-600" : "text-gray-700"
    }`;

  return (
    <div className="overflow-hidden rounded-lg border border-gray-300 bg-white">
      {/* Toolbar */}

      <div className="flex flex-wrap items-center justify-between gap-1 border-b bg-gray-50 p-2">
        <div className="max-[450px]:border-b-border flex flex-wrap items-center gap-2 max-[450px]:border-b">
          <button
            type="button"
            className={buttonClass(editor.isActive("bold"))}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <b>B</b>
          </button>

          <button
            type="button"
            className={buttonClass(editor.isActive("italic"))}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <i>I</i>
          </button>

          <button
            type="button"
            className={buttonClass(editor.isActive("underline"))}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <u>U</u>
          </button>

          <button
            type="button"
            className={buttonClass(editor.isActive("strike"))}
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <s>S</s>
          </button>
        </div>

        <span className="mx-1 h-6 w-px bg-gray-300 max-[450px]:hidden" />

        <div className="max-[450px]:border-b-border flex flex-wrap items-center gap-2 max-[450px]:border-b">
          {[1, 2, 3].map((level) => (
            <button
              key={level}
              type="button"
              className={buttonClass(editor.isActive("heading", { level }))}
              onClick={() =>
                editor
                  .chain()
                  .focus()
                  .toggleHeading({ level: level as 1 | 2 | 3 })
                  .run()
              }
            >
              H{level}
            </button>
          ))}

          <button
            type="button"
            className={buttonClass(editor.isActive("paragraph"))}
            onClick={() => editor.chain().focus().setParagraph().run()}
          >
            P
          </button>
        </div>

        <span className="mx-1 h-6 w-px bg-gray-300 max-[450px]:hidden" />

        <div className="max-[450px]:border-b-border flex flex-wrap items-center gap-2 max-[450px]:border-b">
          <button
            type="button"
            className={buttonClass(editor.isActive("bulletList"))}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            • List
          </button>

          <button
            type="button"
            className={buttonClass(editor.isActive("orderedList"))}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            1. List
          </button>

          <button
            type="button"
            className={buttonClass(editor.isActive("blockquote"))}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
          >
            Quote
          </button>
        </div>

        <span className="mx-1 h-6 w-px bg-gray-300 max-[450px]:hidden" />

        <div className="max-[450px]:border-b-border flex flex-wrap items-center gap-2 max-[450px]:border-b">
          <button
            type="button"
            className={buttonClass(editor.isActive({ textAlign: "left" }))}
            onClick={() => editor.chain().focus().setTextAlign("left").run()}
          >
            Left
          </button>

          <button
            type="button"
            className={buttonClass(editor.isActive({ textAlign: "center" }))}
            onClick={() => editor.chain().focus().setTextAlign("center").run()}
          >
            Center
          </button>

          <button
            type="button"
            className={buttonClass(editor.isActive({ textAlign: "right" }))}
            onClick={() => editor.chain().focus().setTextAlign("right").run()}
          >
            Right
          </button>
        </div>

        <span className="mx-1 h-6 w-px bg-gray-300 max-[450px]:hidden" />

        <div className="max-[450px]:border-b-border flex flex-wrap items-center gap-2 max-[450px]:border-b">
          <button
            type="button"
            className={buttonClass(false)}
            onClick={() => {
              const url = window.prompt("Enter URL:");

              if (url) {
                editor.chain().focus().setLink({ href: url }).run();
              }
            }}
          >
            Link
          </button>

          <button
            type="button"
            className={buttonClass(false)}
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
          >
            HR
          </button>
        </div>

        <span className="mx-1 h-6 w-px bg-gray-300 max-[450px]:hidden" />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={buttonClass(false)}
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
          >
            Undo
          </button>

          <button
            type="button"
            className={buttonClass(false)}
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
          >
            Redo
          </button>

          <button
            type="button"
            className={buttonClass(false)}
            onClick={() =>
              editor.chain().focus().unsetAllMarks().clearNodes().run()
            }
          >
            Clear
          </button>
        </div>
      </div>

      {/* Editor */}

      <EditorContent
        editor={editor}
        className="min-h-62.5 p-4 outline-none [&_.tiptap]:min-h-55 [&_.tiptap]:outline-none [&_.tiptap_blockquote]:border-l-4 [&_.tiptap_blockquote]:border-gray-300 [&_.tiptap_blockquote]:pl-4 [&_.tiptap_blockquote]:italic [&_.tiptap_h1]:my-3 [&_.tiptap_h1]:text-2xl [&_.tiptap_h1]:font-bold [&_.tiptap_h2]:my-3 [&_.tiptap_h2]:text-xl [&_.tiptap_h2]:font-bold [&_.tiptap_h3]:my-2 [&_.tiptap_h3]:text-lg [&_.tiptap_h3]:font-semibold [&_.tiptap_ol]:list-decimal [&_.tiptap_ol]:pl-6 [&_.tiptap_p]:my-2 [&_.tiptap_ul]:list-disc [&_.tiptap_ul]:pl-6"
      />
    </div>
  );
}
