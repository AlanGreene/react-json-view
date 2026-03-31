import React from 'react';

//theme
import Theme from './../../themes/getStyle';

export class JsonBoolean extends React.PureComponent {
    render() {
        const type_name = 'bool';
        const { props } = this;

        return (
            <div {...Theme(props.theme, 'boolean')}>
                {props.value ? 'true' : 'false'}
            </div>
        );
    }
}

export class JsonFloat extends React.PureComponent {
    render() {
        const type_name = 'float';
        const { props } = this;
        return (
            <div {...Theme(props.theme, 'float')}>
                {this.props.value}
            </div>
        );
    }
}

export class JsonInteger extends React.PureComponent {
    render() {
        const type_name = 'int';
        const { props } = this;
        return (
            <div {...Theme(props.theme, 'integer')}>
                {this.props.value}
            </div>
        );
    }
}

export class JsonNull extends React.PureComponent {
    render() {
        return <div {...Theme(this.props.theme, 'null')}>null</div>;
    }
}

export class JsonString extends React.PureComponent {
    render() {
        const { props } = this;
        const { theme } = props;
        let { value } = props;
        let style = { style: { cursor: 'default' } };

        return (
            <div {...Theme(theme, 'string')}>
                <span
                    class="string-value"
                    {...style}
                >
                    "{value}"
                </span>
            </div>
        );
    }
}

export class JsonUndefined extends React.PureComponent {
    render() {
        return <div {...Theme(this.props.theme, 'undefined')}>undefined</div>;
    }
}

export { default as JsonObject } from './Object';
