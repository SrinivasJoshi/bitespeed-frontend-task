import { TextNode } from './TextNode/TextNode';
import { TextSidebar } from './TextNode/TextSidebar';
import { NumberNode } from './NumberNode/NumberNode';
import { NumberSidebar } from './NumberNode/NumberSidebar';

export const nodeTypes = {
    textNode: TextNode,
    numberNode: NumberNode,
};

export const nodeSidebars = {
    textNode: TextSidebar,
    numberNode: NumberSidebar,
};