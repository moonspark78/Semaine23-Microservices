const gateway = require("fast-gateway");

const port = 9001;
const server = gateway({
  routes: [
    {
      prefix: "/api/order",
      target: "http://172.21.0.2:8081/",
      hooks: {}
    },
    {
      prefix: "/api/payment",
      target: "http://172.21.0.3:8082/",
      hooks: {}
    }
  ]
});

server.get('/mytesting', (req, res) => {
  res.send("Gateway Called");
});

server.start(port).then(server => {
  console.log("Gateway is running " + port);
});