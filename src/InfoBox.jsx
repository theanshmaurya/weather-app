import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  let HAZE_IMG =
    "https://images.unsplash.com/photo-1447014421976-7fec21d26d86?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

  let COLD_IMG =
    "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  let HOT_IMG =
    "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  let RAIN_IMG =
    "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

  //   let info = {
  //     city: "Delhi",
  //     feels_like: 24.84,
  //     temp: 25.05,
  //     tempMin: 25.05,
  //     humidity: 47,
  //     weather: "haze",
  //   };

  return (
    <div className="InfoBox">
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={
            info.humidity > 80 ? RAIN_IMG : info.temp > 15 ? HOT_IMG : COLD_IMG
          }
          title="green iguana"
        />
        <CardContent className="card_content">
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary" }}
            component={"span"}
          >
            <p>Temperature = {info.temp} &deg;C</p>

            <p>Min Temp = {info.tempMin} &deg;C</p>
            <p>Feels Like = {info.feelsLike}&deg;C</p>
            <p>Humidity = {info.humidity}</p>
            <p>
              Weather is{" "}
              <i>
                <b>{info.weather}</b>
              </i>
            </p>
          </Typography>
        </CardContent>
        <CardActions>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <Button size="small">Share</Button>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <Button size="small">Learn More</Button>
        </CardActions>
      </Card>
    </div>
  );
}
