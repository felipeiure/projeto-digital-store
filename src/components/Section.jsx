const Section = ({ title, children, titleAlign = "left"}) => {
    return(
        <section className="max-w-[1200px] mx-auto px-6 mt-16">
            {title && <h2 className="text-2xl font-bold mb-8">{title}</h2>}
                {children}
        </section>
    );
}

export default Section;