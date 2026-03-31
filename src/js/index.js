import React from 'react';
import JsonViewer from './components/JsonViewer';
import { toType } from './helpers/util';
import ObjectAttributes from './stores/ObjectAttributes';

//global theme
import Theme from './themes/getStyle';

//forward src through to JsonObject component
class ReactJsonView extends React.PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            src: ReactJsonView.defaultProps.src,
            name: ReactJsonView.defaultProps.name,
            theme: ReactJsonView.defaultProps.theme,
            // the state object also needs to remember the prev prop values, because we need to compare
            // old and new props in getDerivedStateFromProps().
            prevSrc: ReactJsonView.defaultProps.src,
            prevName: ReactJsonView.defaultProps.name,
            prevTheme: ReactJsonView.defaultProps.theme
        };
    }

    //reference id for this instance
    rjvId = Date.now().toString();

    //all acceptable props and default values
    static defaultProps = {
        src: {},
        name: 'root',
        theme: 'rjv-default',
        collapsed: false,
        shouldCollapse: false,
        groupArraysAfterLength: 100,
        indentWidth: 4,
        style: {},
        displayArrayKey: true
    };

    // will trigger whenever setState() is called, or parent passes in new props.
    static getDerivedStateFromProps(nextProps, prevState) {
        if (
            nextProps.src !== prevState.prevSrc ||
            nextProps.name !== prevState.prevName ||
            nextProps.theme !== prevState.prevTheme
        ) {
            // if we pass in new props, we re-validate
            const newPartialState = {
                src: nextProps.src,
                name: nextProps.name,
                theme: nextProps.theme,
                prevSrc: nextProps.src,
                prevName: nextProps.name,
                prevTheme: nextProps.theme
            };

            return newPartialState;
        }
        return null;
    }

    componentDidMount() {
        // initialize
        ObjectAttributes.set(this.rjvId, 'global', 'src', this.state.src);
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevProps.src !== this.state.src) {
            ObjectAttributes.set(this.rjvId, 'global', 'src', this.state.src);
        }
    }

    render() {
        const {
            theme,
            src,
            name
        } = this.state;

        const { style } = this.props;

        return (
            <div
                class="react-json-view"
                style={{ ...Theme(theme, 'app-container').style, ...style }}
            >
                <JsonViewer
                    {...this.props}
                    src={src}
                    name={name}
                    theme={theme}
                    type={toType(src)}
                    rjvId={this.rjvId}
                />
            </div>
        );
    }
}

export default ReactJsonView;
