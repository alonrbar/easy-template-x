import { ScopeData } from "src/compilation/scopeData";
import { Tag, TagPlacement } from "src/compilation/tag";
import { TemplateContext } from "src/compilation/templateContext";
import { TemplateSyntaxError } from "src/errors";
import { officeMarkup, RelType } from "src/office";
import { TemplatePlugin } from "src/plugins/templatePlugin";
import { xml, XmlNode } from "src/xml";
import { LinkContent } from "./linkContent";

export class LinkPlugin extends TemplatePlugin {

    public readonly contentType = 'link';

    public async simpleTagReplacements(tag: Tag, data: ScopeData, context: TemplateContext): Promise<void> {

        if (tag.placement !== TagPlacement.TextNode) {
            throw new TemplateSyntaxError(`Link tag "${tag.rawText}" must be placed in a text node but was placed in ${tag.placement}`);
        }

        const content = data.getScopeData<LinkContent>();
        if (!content || !content.target) {
            officeMarkup.modify.removeTag(tag);
            return;
        }

        // Add rel
        const relId = await context.currentPart.rels.add(content.target, RelType.Link, 'External');

        // Generate markup
        const wordTextNode = officeMarkup.query.containingTextNode(tag.xmlTextNode);
        const wordRunNode = officeMarkup.query.containingRunNode(wordTextNode);
        const linkMarkup = this.generateMarkup(content, relId, wordRunNode);

        // Add to document
        this.insertHyperlinkNode(linkMarkup, wordRunNode, wordTextNode);
    }

    private generateMarkup(content: LinkContent, relId: string, wordRunNode: XmlNode) {

        // http://officeopenxml.com/WPhyperlink.php

        let tooltip = '';
        if (content.tooltip) {
            tooltip += `w:tooltip="${xml.parser.encodeAttributeValue(content.tooltip)}" `;
        }

        const markupText = `
            <w:hyperlink r:id="${relId}" ${tooltip}w:history="1">
                <w:r>
                    <w:rPr>
                        <w:rStyle w:val="Hyperlink"/>
                    </w:rPr>
                    <w:t>${xml.parser.encodeValue(content.text || content.target)}</w:t>
                </w:r>
            </w:hyperlink>
        `;
        const markupXml = xml.parser.parse(markupText);
        xml.modify.removeEmptyTextNodes(markupXml); // remove whitespace

        // Copy props from original run node (preserve style)
        const runProps = xml.query.findChild(wordRunNode, officeMarkup.query.isRunPropertiesNode);
        if (runProps) {
            const linkRunProps = xml.create.cloneNode(runProps, true);
            markupXml.childNodes[0].childNodes.unshift(linkRunProps);
        }

        return markupXml;
    }

    private insertHyperlinkNode(linkMarkup: XmlNode, tagRunNode: XmlNode, tagTextNode: XmlNode) {

        // Links are inserted at the 'run' level.
        // Therefor we isolate the link tag to it's own run (it is already
        // isolated to it's own text node), insert the link markup and remove
        // the run.
        let textNodesInRun = tagRunNode.childNodes.filter(node => officeMarkup.query.isTextNode(node));
        if (textNodesInRun.length > 1) {

            const [runBeforeTag] = xml.modify.splitByChild(tagRunNode, tagTextNode, true);
            textNodesInRun = runBeforeTag.childNodes.filter(node => officeMarkup.query.isTextNode(node));

            xml.modify.insertAfter(linkMarkup, runBeforeTag);
            if (textNodesInRun.length === 0) {
                xml.modify.remove(runBeforeTag);
            }
        }

        // Already isolated
        else {
            xml.modify.insertAfter(linkMarkup, tagRunNode);
            xml.modify.remove(tagRunNode);
        }
    }
}
