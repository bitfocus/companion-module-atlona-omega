import type ModuleInstance from '../main.js'
import { commonVariableDefinitions } from './common.js'

export type VariablesSchema = {
	audioOut1Mono: string
	audioOut2Mono: string
	input1Connected: string
	input2Connected: string
	input3Connected: string
	input4Connected: string
	input5Connected: string
	input6Connected: string
	output1Enabled: string
	output2Enabled: string
	routeOutput1: string
	routeOutput2: string
	rs232consoleBaud: number
	rs232consoleDataBits: number
	rs232consoleParity: string
	rs232consoleStopBits: number
	rs232port1Baud: number
	rs232port1DataBits: number
	rs232port1Parity: string
	rs232port1StopBits: number
	rs232port2Baud: number
	rs232port2DataBits: number
	rs232port2Parity: string
	rs232port2StopBits: number
	rs232port3Baud: number
	rs232port3DataBits: number
	rs232port3Parity: string
	rs232port3StopBits: number
	statusAudioOutMuteAnalog1: boolean
	statusAudioOutMuteAnalog2: boolean
	statusAudioOutMuteHDBaseT: boolean
	statusAudioOutMuteHDMI: boolean
	statusAudioOutVolHDBaseT: number
	statusAudioOutVolHDMI: number
	statusAudioOutVolAnalog1: number
	statusAudioOutVolAnalog2: number
	statusBlink: string
	statusCommaWait: string
	statusPower: string
	statusUsbHostLogic: string
	statusUsbHostRoute: string
}

export function UpdateVariableDefinitions(self: ModuleInstance): void {
	self.setModelVariableDefinitions({
		...commonVariableDefinitions,
		audioOut1Mono: { name: 'Audio Output 1 DownMix to Mono (off is Stereo)' },
		audioOut2Mono: { name: 'Audio Output 2 DownMix to Mono (off is Stereo)' },
		input1Connected: { name: 'Input 1 Connection Status' },
		input2Connected: { name: 'Input 2 Connection Status' },
		input3Connected: { name: 'Input 3 Connection Status' },
		input4Connected: { name: 'Input 4 Connection Status' },
		input5Connected: { name: 'Input 5 Connection Status' },
		input6Connected: { name: 'Input 6 Connection Status' },
		output1Enabled: { name: 'Output 1 Enable Status' },
		output2Enabled: { name: 'Output 2 Enable Status' },
		routeOutput1: { name: 'Output 1 Route Status' },
		routeOutput2: { name: 'Output 2 Route Status' },
		rs232consoleBaud: { name: 'RS-232 Console Baud Rate' },
		rs232consoleDataBits: { name: 'RS-232 Console Data Bits' },
		rs232consoleParity: { name: 'RS-232 Console Parity' },
		rs232consoleStopBits: { name: 'RS-232 Console Stop Bits' },
		rs232port1Baud: { name: 'HDBaseT Input 1 RS-232 Baud Rate' },
		rs232port1DataBits: { name: 'HDBaseT Input 1 RS-232 Data Bits' },
		rs232port1Parity: { name: 'HDBaseT Input 1 RS-232 Parity' },
		rs232port1StopBits: { name: 'HDBaseT Input 1 RS-232 Stop Bits' },
		rs232port2Baud: { name: 'HDBaseT Input 2 RS-232 Baud Rate' },
		rs232port2DataBits: { name: 'HDBaseT Input 2 RS-232 Data Bits' },
		rs232port2Parity: { name: 'HDBaseT Input 2 RS-232 Parity' },
		rs232port2StopBits: { name: 'HDBaseT Input 2 RS-232 Stop Bits' },
		rs232port3Baud: { name: 'HDBaseT Output RS-232 Baud Rate' },
		rs232port3DataBits: { name: 'HDBaseT Output RS-232 Data Bits' },
		rs232port3Parity: { name: 'HDBaseT Output RS-232 Parity' },
		rs232port3StopBits: { name: 'HDBaseT Output RS-232 Stop Bits' },
		statusAudioOutMuteAnalog1: { name: 'Analog Audio Output 1 Mute status' },
		statusAudioOutMuteAnalog2: { name: 'Analog Audio Output 2 Mute status' },
		statusAudioOutMuteHDBaseT: { name: 'HDBaseT Audio Output Mute status)' },
		statusAudioOutMuteHDMI: { name: 'HDMI Audio Output Mute status' },
		statusAudioOutVolHDBaseT: { name: 'HDBaseT Audio Output Master Volume' },
		statusAudioOutVolHDMI: { name: 'HDMI Audio Output Master Volume' },
		statusAudioOutVolAnalog1: { name: 'Analog Audio Output 1 Master Volume' },
		statusAudioOutVolAnalog2: { name: 'Analog Audio Output 2 Master Volume' },
		statusBlink: { name: 'Blink status' },
		statusCommaWait: { name: 'CommaWait status' },
		statusPower: { name: 'Power status' },
		statusUsbHostLogic: { name: 'USB Host configuration' },
		statusUsbHostRoute: { name: 'USB Host Route configuration' },
	})
}
