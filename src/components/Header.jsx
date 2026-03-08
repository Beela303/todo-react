import styled from "styled-components";

const H1 = styled.h1`
  color: white;
  background-color: #1d1d1d;

  font-size: 2em;
  text-align: center;
  margin: 1em;
  padding: 0.25em 1em;
  border-radius: 30px;
`;

function Header() {
  return (
    
    <div className="header">
      <H1>Welcome to TodoYou</H1>
    </div>
  );
}

export default Header;