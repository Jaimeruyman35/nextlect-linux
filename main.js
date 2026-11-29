const { app, BrowserWindow, shell } = require('electron')

const URL_APP = 'https://nextlect.com/'
const ORIGEN = new URL(URL_APP).origin

// Una sola instancia: si se abre otra vez, se enfoca la ventana existente.
if (!app.requestSingleInstanceLock()) app.quit()

let ventana
app.on('second-instance', () => {
  if (ventana) {
    if (ventana.isMinimized()) ventana.restore()
    ventana.focus()
  }
})

function crearVentana() {
  ventana = new BrowserWindow({
    width: 1280,
    height: 800,
    title: 'NextLect',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  })
  ventana.loadURL(URL_APP)

  // Enlaces externos se abren en el navegador, no dentro de la app.
  ventana.webContents.setWindowOpenHandler(({ url }) => {
    if (new URL(url).origin !== ORIGEN) shell.openExternal(url)
    else ventana.loadURL(url)
    return { action: 'deny' }
  })
}

app.whenReady().then(crearVentana)
app.on('window-all-closed', () => app.quit())
