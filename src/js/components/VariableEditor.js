import React from 'react';

//data type components
import {
    JsonBoolean,
    JsonFloat,
    JsonInteger,
    JsonNull,
    JsonString,
    JsonUndefined
} from './DataTypes';

//theme
import Theme from './../themes/getStyle';

class VariableEditor extends React.PureComponent {
    render() {
        const {
            variable,
            singleIndent,
            type,
            theme,
            namespace,
            indentWidth,
            displayArrayKey
        } = this.props;
        return (
            <div
                {...Theme(theme, 'objectKeyVal', {
                    paddingLeft: indentWidth * singleIndent
                })}
                class="variable-row"
                key={variable.name}
            >
                {type == 'array' ? (
                    displayArrayKey ? (
                        <span
                            {...Theme(theme, 'array-key')}
                            key={variable.name + '_' + namespace}
                        >
                            {variable.name}
                            <div {...Theme(theme, 'colon')}>:</div>
                        </span>
                    ) : null
                ) : (
                    <span>
                        <span
                            {...Theme(theme, 'object-name')}
                            class="object-key"
                            key={variable.name + '_' + namespace}
                        >
                            <span style={{ display: 'inline-block' }}>
                                {variable.name}
                            </span>
                        </span>
                        <span {...Theme(theme, 'colon')}>:</span>
                    </span>
                )}
                <div
                    class="variable-value"
                    {...Theme(theme, 'variableValue', {
                        cursor: 'default'
                    })}
                >
                    {this.getValue(variable)}
                </div>
            </div>
        );
    }

    getValue = variable => {
        const { props } = this;
        switch (variable.type) {
            case 'string':
                return <JsonString value={variable.value} {...props} />;
            case 'integer':
                return <JsonInteger value={variable.value} {...props} />;
            case 'float':
                return <JsonFloat value={variable.value} {...props} />;
            case 'boolean':
                return <JsonBoolean value={variable.value} {...props} />;
            case 'null':
                return <JsonNull {...props} />;
            case 'undefined':
                return <JsonUndefined {...props} />;
            default:
                // catch-all for types that weren't anticipated
                return (
                    <div class="object-value">
                        {JSON.stringify(variable.value)}
                    </div>
                );
        }
    };
}

//export component
export default VariableEditor;
