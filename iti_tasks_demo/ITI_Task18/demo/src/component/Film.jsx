import React, { Component } from 'react'

export default class Film extends Component {
render() {
    const{id,title}=this.props;
    return (
    <div
        style={{
        background: "violet",
        width: 600,
        marginBottom: 10,
        padding: 10,
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
        borderRadius: 8,
        }}
    >
        <h3 style={{ margin: 0 }}>Id: {id}</h3>
        <h3 style={{ margin: 0 }}>Movie name: {title}</h3>
    </div>
    );
}
}

