import styled from "styled-components";

const P = styled.p`
  color: white;
  background-color: #1d1d1d;

  font-size: 1em;
  margin: 1em;
  padding: 0.25em 1em;
  border-radius: 13px;
`;

const A = styled.a`
  color: white;
  background-color: purple;
  
  text-decoration: none;
`;

function footer() {
  return (
    
    <div className="footer">
      <P>Thanks for using TodoYou! Created by <A href="http://beela303.vercel.app/" target="_blank" rel="noopener noreferrer">Nabila Abubakar</A></P>
    </div>
  );
}

export default footer;