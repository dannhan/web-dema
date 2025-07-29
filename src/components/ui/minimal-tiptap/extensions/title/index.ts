import Heading from "@tiptap/extension-heading";

export const Title = Heading.extend({
  // Give it a new, unique name
  name: "title",

  // Set it to be a level 1 heading by default
  addOptions() {
    return {
      levels: [1], // Only allow level 1
    };
  },

  // This is a top-level node
  group: "block",

  // A title should only contain text
  content: "inline*",

  // This makes it a "defining" node, which helps with cursor behavior
  defining: true,

  // Remove the `addAttributes` block and use this instead.
  // This function directly sets the HTML output for this specific node.
  renderHTML({ HTMLAttributes }: { HTMLAttributes: { class: string } }) {
    return [
      "h1",
      { ...HTMLAttributes, class: "heading-node" }, // Merge attributes and add your class
      0, // This '0' is where the node's content will be rendered
    ];
  },
});
