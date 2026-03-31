import { rjv_default, rjv_grey } from './base16/rjv-themes';
import constants from './styleConstants';
import { createStyling } from 'react-base16-styling';

const colorMap = theme => ({
    backgroundColor: theme.base00,
    ellipsisColor: theme.base09,
    braceColor: theme.base07,
    expandedIcon: theme.base0D,
    collapsedIcon: theme.base0E,
    keyColor: theme.base07,
    arrayKeyColor: theme.base0C,
    objectBorder: theme.base02,
    dataTypes: {
        boolean: theme.base0E,
        float: theme.base0B,
        integer: theme.base0F,
        string: theme.base09,
        null: theme.base0A,
        undefined: theme.base05,
        background: theme.base02
    }
});

const getDefaultThemeStyling = theme => {
    const colors = colorMap(theme);

    return {
        'app-container': {
            fontFamily: constants.globalFontFamily,
            cursor: constants.globalCursor,
            backgroundColor: colors.backgroundColor,
            position: 'relative'
        },
        ellipsis: {
            display: 'inline-block',
            color: colors.ellipsisColor,
            fontSize: constants.ellipsisFontSize,
            lineHeight: constants.ellipsisLineHeight,
            cursor: constants.ellipsisCursor
        },
        'brace-row': {
            display: 'inline-block',
            cursor: 'pointer'
        },
        brace: {
            display: 'inline-block',
            cursor: constants.braceCursor,
            fontWeight: constants.braceFontWeight,
            color: colors.braceColor
        },
        'expanded-icon': {
            color: colors.expandedIcon
        },
        'collapsed-icon': {
            color: colors.collapsedIcon
        },
        colon: {
            display: 'inline-block',
            margin: constants.keyMargin,
            color: colors.keyColor,
            verticalAlign: 'top'
        },
        objectKeyVal: (component, variable_style) => {
            return {
                style: {
                    paddingTop: constants.keyValPaddingTop,
                    paddingRight: constants.keyValPaddingRight,
                    paddingBottom: constants.keyValPaddingBottom,
                    borderLeft:
                        constants.keyValBorderLeft + ' ' + colors.objectBorder,
                    ':hover': {
                        paddingLeft: variable_style.paddingLeft - 1 + 'px',
                        borderLeft:
                            constants.keyValBorderHover +
                            ' ' +
                            colors.objectBorder
                    },
                    ...variable_style
                }
            };
        },
        'object-key-val-no-border': {
            padding: constants.keyValPadding
        },
        'pushed-content': {
            marginLeft: constants.pushedContentMarginLeft
        },
        variableValue: (component, variable_style) => {
            return {
                style: {
                    display: 'inline-block',
                    paddingRight: constants.variableValuePaddingRight,
                    position: 'relative',
                    ...variable_style
                }
            };
        },
        'object-name': {
            display: 'inline-block',
            color: colors.keyColor,
            letterSpacing: constants.keyLetterSpacing,
            fontStyle: constants.keyFontStyle,
            verticalAlign: constants.keyVerticalAlign,
            opacity: constants.keyOpacity,
            ':hover': {
                opacity: constants.keyOpacityHover
            }
        },
        'array-key': {
            display: 'inline-block',
            color: colors.arrayKeyColor,
            letterSpacing: constants.keyLetterSpacing,
            fontStyle: constants.keyFontStyle,
            verticalAlign: constants.keyVerticalAlign,
            opacity: constants.keyOpacity,
            ':hover': {
                opacity: constants.keyOpacityHover
            }
        },
        boolean: {
            display: 'inline-block',
            color: colors.dataTypes.boolean
        },
        float: {
            display: 'inline-block',
            color: colors.dataTypes.float
        },
        integer: {
            display: 'inline-block',
            color: colors.dataTypes.integer
        },
        string: {
            display: 'inline-block',
            color: colors.dataTypes.string
        },
        null: {
            display: 'inline-block',
            color: colors.dataTypes.null,
            fontSize: constants.nullFontSize,
            fontWeight: constants.nullFontWeight,
            backgroundColor: colors.dataTypes.background,
            padding: constants.nullPadding,
        },
        undefined: {
            display: 'inline-block',
            color: colors.dataTypes.undefined,
            fontSize: constants.undefinedFontSize,
            padding: constants.undefinedPadding,
            backgroundColor: colors.dataTypes.background
        },
        'array-group-meta-data': {
            display: 'inline-block',
            padding: constants.arrayGroupMetaPadding
        },
        'object-meta-data': {
            display: 'inline-block',
            padding: constants.metaDataPadding
        },
        'icon-container': {
            display: 'inline-block',
            width: constants.iconContainerWidth
        }
    };
};

const getStyle = theme => {
    let rjv_theme = rjv_default;
    if (theme === false || theme === 'none') {
        rjv_theme = rjv_grey;
    }

    return createStyling(getDefaultThemeStyling, { defaultBase16: rjv_theme })(
        theme
    );
};

export default function style(theme, component, args) {
    if (!theme) {
        console.error('theme has not been set');
    }

    return getStyle(theme)(component, args);
}
