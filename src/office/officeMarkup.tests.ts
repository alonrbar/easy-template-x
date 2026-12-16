import { officeMarkup, OfficeMarkup } from "src/office";
import { XmlTextNode } from "src/xml";
import { parseXml } from "test/testUtils";
import { describe, expect, test } from "vitest";

describe(OfficeMarkup, () => {

    describe("modify", () => {

        describe(officeMarkup.modify.joinTextNodesRange, () => {

            test('join a range of text nodes from the same run', () => {
                const paragraphNode = parseXml(`
                    <w:p>
                        <w:r>
                            <w:t>1</w:t>
                            <w:t>2</w:t>
                            <w:t>3</w:t>
                        </w:r>
                    </w:p>
                `);
                const runNode = paragraphNode.childNodes[0];
                const firstXmlTextNode = runNode.childNodes[0].childNodes[0] as XmlTextNode;
                expect(firstXmlTextNode.textContent).toEqual('1');
                const lastXmlTextNode = runNode.childNodes[2].childNodes[0] as XmlTextNode;
                expect(lastXmlTextNode.textContent).toEqual('3');

                officeMarkup.modify.joinTextNodesRange(firstXmlTextNode, lastXmlTextNode);

                expect(runNode.childNodes.length).toEqual(1);
                expect(runNode.childNodes[0].childNodes.length).toEqual(1);
                expect(runNode.childNodes[0].childNodes[0]).toEqual(firstXmlTextNode);
                expect(firstXmlTextNode.textContent).toEqual('123');
            });

            test('join a range of text nodes from three different runs', () => {
                const paragraphNode = parseXml(`
                    <w:p>
                        <w:r>
                            <w:t>1</w:t>
                            <w:t>2</w:t>
                            <w:t>3</w:t>
                        </w:r>
                        <w:r>
                            <w:t>4</w:t>
                        </w:r>
                        <w:r>
                            <w:t>5</w:t>
                            <w:t>6</w:t>
                        </w:r>
                    </w:p>
                `);
                const firstRunNode = paragraphNode.childNodes[0];
                const firstXmlTextNode = firstRunNode.childNodes[0].childNodes[0] as XmlTextNode;
                expect(firstXmlTextNode.textContent).toEqual('1');
                const thirdRunNode = paragraphNode.childNodes[2];
                const lastXmlTextNode = thirdRunNode.childNodes[1].childNodes[0] as XmlTextNode;
                expect(lastXmlTextNode.textContent).toEqual('6');

                officeMarkup.modify.joinTextNodesRange(firstXmlTextNode, lastXmlTextNode);

                expect(paragraphNode.childNodes.length).toEqual(1);
                expect(firstRunNode.childNodes.length).toEqual(1);
                expect(firstRunNode.childNodes[0].childNodes.length).toEqual(1);
                expect(firstRunNode.childNodes[0].childNodes[0]).toEqual(firstXmlTextNode);
                expect(firstXmlTextNode.textContent).toEqual('123456');
            });

            test('only join nodes from the specified range', () => {
                const paragraphNode = parseXml(`
                    <w:p>
                        <w:r>
                            <w:t>0</w:t>
                        </w:r>
                        <w:r>
                            <w:t>1</w:t>
                            <w:t>2</w:t>
                            <w:t>3</w:t>
                        </w:r>
                        <w:r>
                            <w:t>4</w:t>
                        </w:r>
                        <w:r>
                            <w:t>5</w:t>
                            <w:t>6</w:t>
                        </w:r>
                    </w:p>
                `);

                const fromRunNode = paragraphNode.childNodes[1];
                const fromXmlTextNode = fromRunNode.childNodes[1].childNodes[0] as XmlTextNode;
                expect(fromXmlTextNode.textContent).toEqual('2');

                const toRunNode = paragraphNode.childNodes[2];
                const toXmlTextNode = toRunNode.childNodes[0].childNodes[0] as XmlTextNode;
                expect(toXmlTextNode.textContent).toEqual('4');

                // modify

                officeMarkup.modify.joinTextNodesRange(fromXmlTextNode, toXmlTextNode);

                // assert

                expect(paragraphNode.childNodes.length).toEqual(3);
                expect(fromRunNode.childNodes.length).toEqual(2);
                expect(fromRunNode.childNodes[1].childNodes.length).toEqual(1);
                expect(fromRunNode.childNodes[1].childNodes[0]).toEqual(fromXmlTextNode);
                expect(fromXmlTextNode.textContent).toEqual('234');
            });

        });

        describe(officeMarkup.modify.joinParagraphs, () => {

            test('moves all content nodes, not only runs', () => {
                const body = parseXml(`
                    <w:body>
                        <w:p>
                            <w:pPr></w:pPr>
                            <w:r></w:r>
                        </w:p>
                        <w:p>
                            <w:pPr></w:pPr>
                            <w:r></w:r>
                            <w:hyperlink></w:hyperlink>
                            <w:sdt></w:sdt>
                            <w:ins></w:ins>
                        </w:p>
                    </w:body>
                `);
                const [first, second] = body.childNodes;

                officeMarkup.modify.joinParagraphs(first, second);

                expect(first.childNodes.map(node => node.nodeName)).toEqual([
                    'w:pPr', 'w:r', 'w:r', 'w:hyperlink', 'w:sdt', 'w:ins'
                ]);
                expect(second.childNodes.map(node => node.nodeName)).toEqual([
                    'w:pPr'
                ]);
            });

            test('does not move DrawingML paragraph properties', () => {
                const body = parseXml(`
                    <a:txBody>
                        <a:p>
                            <a:pPr></a:pPr>
                            <a:r></a:r>
                        </a:p>
                        <a:p>
                            <a:pPr></a:pPr>
                            <a:r></a:r>
                            <a:br></a:br>
                            <a:endParaRPr></a:endParaRPr>
                        </a:p>
                    </a:txBody>
                `);
                const [first, second] = body.childNodes;

                officeMarkup.modify.joinParagraphs(first, second);

                expect(first.childNodes.map(node => node.nodeName)).toEqual([
                    'a:pPr', 'a:r', 'a:r', 'a:br'
                ]);
            });
        });
    });

});
