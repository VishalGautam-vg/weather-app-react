import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  const INIT_URL =
    "https://plus.unsplash.com/premium_photo-1673415819372-e57ae96bb202?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZHVzdHklMjBzdW1tZXJ8ZW58MHx8MHx8fDA%3D";

  let Cold_URL =
    "https://media.istockphoto.com/id/2155725480/photo/morning-bonfire-warmth.webp?a=1&b=1&s=612x612&w=0&k=20&c=O3hxdUb3tOOl30J3Digf5HzfDuQhW6mE0Fh-FxPgwn8=";

  let Hot_URL="https://media.istockphoto.com/id/1213810745/photo/freelancer-with-laptop-computer-working-on-the-beach-freelance-work.webp?a=1&b=1&s=612x612&w=0&k=20&c=6u8CSHQzu-ApfAJBvH40lja0GLEsuM25ZrCgXQ67KWY=";

  let Rain_URL="https://plus.unsplash.com/premium_photo-1700131051396-307a36e3ef85?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cmFpbnxlbnwwfHwwfHx8MA%3D%3D";


  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={info.humidity>80 ? Rain_URL:info.temp>15?Hot_URL:Cold_URL}
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component="span"
            >
              <p>Temperature = {info.temp}&deg;c</p>
              <p>Humidity = {info.humidity}</p>
              <p>Min Temp = {info.tempMin}&deg;c</p>
              <p>Max Temp = {info.tempMax}&deg;c</p>
              <p>
                The weather can be described as <i>{info.weather}</i> and feels
                like {info.feelslike}&deg;c
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
