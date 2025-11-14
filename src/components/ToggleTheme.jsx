import '../index.css'
export function ToggleTheme({img, onClick, theme}){
    const ClassName = "cursor-pointer bg-icon"
    const newTheme = ClassName + " " + theme
    return(
        <button className={newTheme} onClick={onClick}><img className="icon" src={img} alt="icon"/></button>
    )
}