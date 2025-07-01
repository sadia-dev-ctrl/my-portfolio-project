import './styles.scss'

const PageHeaderContent=(props)=>{
    const {headerText,icon}=props;
    return(
        <div className="wraapper">
            <h2>{headerText}</h2>
            <span>{icon}</span>
        </div>
    );
};

export default PageHeaderContent;