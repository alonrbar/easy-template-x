
/**
 * Wordprocessing Markup Language node names.
 */
class W {
    public readonly Paragraph = 'w:p';
    public readonly ParagraphProperties = 'w:pPr';
    public readonly Run = 'w:r';
    public readonly RunProperties = 'w:rPr';
    public readonly Text = 'w:t';
    public readonly Tab = 'w:tab';
    public readonly LastRenderedPageBreak = 'w:lastRenderedPageBreak';
    public readonly BookmarkStart = 'w:bookmarkStart';
    public readonly BookmarkEnd = 'w:bookmarkEnd';
    /**
     * Proofing error (spelling or grammar) marker.
     */
    public readonly ProofError = 'w:proofErr';
    public readonly SectionProperties = 'w:sectPr';
    public readonly Table = 'w:tbl';
    public readonly TableRow = 'w:tr';
    public readonly TableCell = 'w:tc';
    public readonly Drawing = 'w:drawing';
    /**
     * VML (legacy) drawing.
     */
    public readonly Picture = 'w:pict';
    /**
     * Embedded object (e.g. OLE object).
     */
    public readonly Object = 'w:object';
    public readonly NumberProperties = 'w:numPr';
    public readonly NumberingId = 'w:numId';
    public readonly ParagraphStyle = 'w:pStyle';
    public readonly Style = 'w:style';
    public readonly BasedOn = 'w:basedOn';
    /**
     * Structured document tag (content control).
     * 
     * See: ECMA-376, Part 1, sections 17.5 and 17.5.2
     */
    public readonly StructuredTag = 'w:sdt';
    /**
     * Structured document tag properties.
     */
    public readonly StructuredTagProperties = 'w:sdtPr';
    /**
     * Structured document tag content.
     */
    public readonly StructuredTagContent = 'w:sdtContent';
    /**
     * Complex field character (legacy form field).
     * 
     * see: http://officeopenxml.com/WPfields.php
     */
    public readonly FieldChar = 'w:fldChar';
}

/**
 * Drawing Markup Language main namespace node names.
 *
 * These elements are part of the main drawingML namespace:
 * xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main".
 */
class A {
    public readonly Paragraph = 'a:p';
    public readonly ParagraphProperties = 'a:pPr';
    /**
     * End paragraph run properties. Must be the last child of the paragraph.
     */
    public readonly EndParagraphRunProperties = 'a:endParaRPr';
    public readonly Run = 'a:r';
    public readonly RunProperties = 'a:rPr';
    public readonly Text = 'a:t';
    public readonly Graphic = 'a:graphic';
    public readonly GraphicData = 'a:graphicData';
    /**
     * Binary large image (or) picture.
     */
    public readonly Blip = 'a:blip';
    public readonly AlphaModFix = 'a:alphaModFix';
}

/**
 * Drawing Markup Language "wordprocessing drawing" namespace node names.
 * 
 * These elements are part of the wordprocessingDrawing namespace:
 * xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing".
 */
class Wp {
    /**
     * docPr stands for "Drawing Object Non-Visual Properties", which isn't
     * exactly a good acronym but that's how it's called nevertheless.
     */
    public readonly DocPr = 'wp:docPr';
    /**
     * Inline DrawingML Object.
     *
     * see: http://officeopenxml.com/drwPicInline.php
     */
    public readonly Inline = 'wp:inline';
    /**
     * Anchor for Floating DrawingML Object.
     * 
     * see: http://officeopenxml.com/drwPicFloating.php
     */
    public readonly FloatingAnchor = 'wp:anchor';
    /**
     * Drawing extent.
     */
    public readonly Extent = 'wp:extent';
}

/**
 * Drawing Markup Language "picture" namespace node names.
 * 
 * These elements are part of the picture namespace:
 * xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture".
 */
class Pic {
    public readonly Pic = 'pic:pic';
    /**
     * Non-visual picture properties.
     */
    public readonly NvPicPr = 'pic:nvPicPr';
    public readonly CnVPr = 'pic:cNvPr';
    /**
     * Binary large image (or) picture fill.
     */
    public readonly BlipFill = 'pic:blipFill';
    /**
     * Shape properties.
     */
    public readonly SpPr = 'pic:spPr';
    public readonly Xfrm = 'a:xfrm';
    public readonly Ext = 'a:ext';
}

/**
 * Markup Compatibility namespace node names.
 *
 * These elements are part of the markup compatibility namespace:
 * xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006".
 */
class Mc {
    /**
     * Alternate content (e.g. a drawing with a VML fallback).
     */
    public readonly AlternateContent = 'mc:AlternateContent';
}

/**
 * Office Markup Language (OML) node names.
 *
 * Office Markup Language is my generic term for the markup languages that are
 * used in Office Open XML documents. Including but not limited to
 * Wordprocessing Markup Language, Drawing Markup Language and Spreadsheet
 * Markup Language.
 * 
 * - For an easy introduction, see: http://officeopenxml.com/WPcontentOverview.php
 * - For the complete specification, see: https://ecma-international.org/publications-and-standards/standards/ecma-376/
 */
export class OmlNode {

    /**
     * Wordprocessing Markup Language node names.
     */
    public static readonly W = new W();

    /**
     * Drawing Markup Language main namespace node names.
     */
    public static readonly A = new A();

    /**
     * Drawing Markup Language "wordprocessing drawing" namespace node names.
     */
    public static readonly Wp = new Wp();

    /**
     * Drawing Markup Language "picture" namespace node names.
     */
    public static readonly Pic = new Pic();

    /**
     * Markup Compatibility namespace node names.
     */
    public static readonly Mc = new Mc();
}

export class OmlAttribute {
    public static readonly SpacePreserve = 'xml:space';
    /**
     * Complex field character type.
     * 
     * see: http://officeopenxml.com/WPfields.php
     */
    public static readonly FieldCharType = 'w:fldCharType';
}