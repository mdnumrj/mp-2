import styled from "styled-components";

type Props = {
  data: any[];
};

const Grid = styled.div`
  padding: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const Card = styled.div`
  width: 220px;
  border: 2px solid black;
  padding: 10px;
  border-radius: 8px;
`;

const Flag = styled.img`
  width: 100%;
  height: 120px;
  object-fit: cover;
  border: 1px solid black;
`;

const Title = styled.h3`
  margin: 10px 0 6px 0;
`;

const Text = styled.p`
  margin: 4px 0;
`;

export default function Countries({ data }: Props) {
  if (!data.length) return <h2>Loading...</h2>;

  return (
    <Grid>
      {data.map((c: any) => (
        <Card key={c.name?.common}>
          <Flag src={c.flags?.png || ""} alt="flag" />
          <Title>{c.name?.common}</Title>
          <Text>Region: {c.region}</Text>
          <Text>Population: {c.population}</Text>
        </Card>
      ))}
    </Grid>
  );
}