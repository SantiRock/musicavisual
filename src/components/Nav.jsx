export function Nav (props) {

    return(
        <nav>
            <h2 id="cc" onClick={props.openCC}><a href="#cc">Creative Coding</a></h2>
            <h2 id="v4lm" onClick={props.openVisuals}><a href="#v4lm">Visuals for Live Music</a></h2>
        </nav>
    );
}

