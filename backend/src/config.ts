
import nodeConfig from "config"

interface Config {
  dbConnectionString: string
  frontendEndpoint: string
  botToken: string
  webServerPort: number
  houseEdge: number
  stripeToken: string
}

const config: Config = {
  botToken: nodeConfig.get<string>("botToken"),
  webServerPort: nodeConfig.get<number>("webServerPort"),
  frontendEndpoint: nodeConfig.get<string>("frontendEndpoint"),
  dbConnectionString: `mongodb+srv://${nodeConfig.get("mongodb.username")}:${nodeConfig.get(
    "mongodb.password"
  )}@${nodeConfig.get("mongodb.host")}/${nodeConfig.get(
    "mongodb.db"
  )}?ssl=true&retryWrites=true&w=majority`,
  houseEdge: nodeConfig.get<number>("houseEdge"),
  stripeToken: process.env.STRIPE_TOKEN || "",
}

export default config
