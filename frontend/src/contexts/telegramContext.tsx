
import { createContext, useContext, useEffect, useState } from "react"
import SuperFetch from "@infrastructure/superFetch"
import { useCustomToast } from "@helpers/toastUtil"
import Wallet from "@services/wallet"

interface TelegramContextType {
  userData: WebAppInitData
  getBalance: () => Promise<void>
  balance: number | null
}

const emptyTelegramContext: TelegramContextType = {
  userData: { hash: "", auth_date: 0 },
  getBalance: async () => {},
  balance: null,
}

const TelegramContext: React.Context<TelegramContextType> =
  createContext<TelegramContextType>(emptyTelegramContext)

interface TelegramProviderProps {
  children: React.ReactNode
}

const TelegramContextProvider: React.FC<TelegramProviderProps> = ({ children }) => {
  const [userData, setUserData] = useState<WebAppInitData>({
    hash: "",
    auth_date: 0,
  })
  const [balance, setBalance] = useState<number | null>(null)

  const showToast = useCustomToast()

  const getBalance = async () => {
    const res = await Wallet.getBalance(showToast)
    if (res === null || res === undefined) return
    setBalance(res)
  }

  useEffect(() => {
    const telegram = window.Telegram?.WebApp

    if (!telegram) return

    telegram.ready()

    if (!telegram.isExpanded) {
      telegram.expand()
    }

    setUserData(telegram.initDataUnsafe)
    SuperFetch.setToken(telegram.initData)
  }, [])

  return (
    <TelegramContext.Provider value={{ userData, getBalance, balance }}>
      {children}
    </TelegramContext.Provider>
  )
}

const useTelegramContext = () => {
  return useContext(TelegramContext)
}

export { TelegramContextProvider, useTelegramContext }
