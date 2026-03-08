import styled from "styled-components";

const Input = styled.input`
  width: 100%;
  text-align: center;
  font-size: 2em;
  border: 2px solid #1d1d1d;
  border-radius: 30px;
`;

function SearchButton() {
  return (
    
    <div className="searchbutton">
      <Input type="search" placeholder="Search for Tasks" />
    </div>
  );
}

export default SearchButton;