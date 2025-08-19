 

const SectionTitle = ({heading,subHeading}) => {
    return (
        <div className="text-center mt-20 mb-10 md:w-4/12 sm:w-8/12 mx-auto ">
             <p className="text-yellow-400 ">----- {subHeading} -----</p>
             <h1 className="lg:text-4xl sm:text-2xl border-y-4 py-3 my-1 uppercase">{heading}</h1>
        </div>
    );
};

export default SectionTitle;