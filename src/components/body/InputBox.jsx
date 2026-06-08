import "./InputBox.css"
function InputBox( {labelName, placeHolder} )
{
  return (
    <div className="input-container">
      <label className="input-label"> {labelName} </label>
      <input type="text" className="input-box" placeholder={placeHolder}></input>
    </div>
  )
}
export default InputBox