
export default function PriceCard(props) {
  return (
    <>
      <div className="priceCard">

        <div className="cardTop">
          <p className="category">{props.category}</p>
          <h2>{props.title}</h2>
        </div>

        <div className="priceSection">
          <h1>{props.price}</h1>

          <h4>{props.originalPrice}</h4>

          <div className="saveTag">
            {props.save}
          </div>
        </div>

        <div className="requirementBox">
          <h5>Requirement</h5>
          <p>{props.requirement}</p>
        </div>

        <button className="getBtn">
          Get Course Now
        </button>

      </div>
    </>
  );
}