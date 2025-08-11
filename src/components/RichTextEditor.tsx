import React, { useState, useCallback } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const onChange = useCallback((state) => {
    setEditorState(state);
  }, []);

  const handleSave = () => {
    const contentState = editorState.getCurrentContent();
    const raw = convertToRaw(contentState);
    console.log('Raw Content:', raw); // Replace with actual save logic
  };

  return (
    <div className="border p-4">
      <Toolbar />
      <Editor
        editorState={editorState}
        onChange={onChange}
        plugins={[toolbarPlugin]}
      />
      <button onClick={handleSave} className="btn btn-primary mt-2">Save</button>
    </div>
  );
};

export default RichTextEditor;