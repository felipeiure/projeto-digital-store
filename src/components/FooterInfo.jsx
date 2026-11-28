function FooterInfo({ title, informations}){
    return(
        <div>
            <h4 className="text-white font font-semibold mb-4 text-sm uppercase tracking-wide">
                {title}
            </h4>

            <ul className="space-y-3">
                {informations.map((item,index) =>(
                    <li key={index}>
                        <a href={item.link} className="text-sm text-gray-400 hover:text-white transition">
                            {item.text}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default FooterInfo;