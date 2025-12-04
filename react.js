import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"

export default function App() {
  return (
    <div className="min-h-screen p-4 grid place-items-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">Painel</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Button className="rounded-2xl w-full p-3">Ação 1</Button>
            <Button className="rounded-2xl w-full p-3">Ação 2</Button>
            <Button className="rounded-2xl w-full p-3">Ação 3</Button>
            <Button className="rounded-2xl w-full p-3">Ação 4</Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
