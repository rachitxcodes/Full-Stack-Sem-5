function MyComponent1({ text, image }) {
    return (
        <>
        <img src={image} alt={text} />
        <p>{text}</p>
        </>
    );
}

function MyComponent2() {
    return (
        <>
        <img src="https://picsum.photos/200/300/" alt="Random Grayscale" />
        <p>My Component 2</p>
        </>
    );
}

export {MyComponent1, MyComponent2};