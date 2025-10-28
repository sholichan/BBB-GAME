"use strict";
import * as CryptoJS from "./aes.js";
const baseUrl = "https://backend.astra.qyubit.com/api/v1";
let gameType = 2;
let sequence = 0;
let gameSession = "";
let playerId = "";
let leaderboard = [];
let leaderboard_single = [];
let sendBuffer = [];
let TulisanKucing = "";
let TanggalSekarang ="";
let JamSekarang = "";


export function GetJamSekarang(){
	// Create a Date object set to the current time
	const now = new Date();

	// Get the UTC time offset in minutes for the "Asia/Jakarta" time zone
	const offset = 7 * 60; // Jakarta is GMT+7

	// Convert the current time to UTC
	const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;

	// Calculate the local time in Jakarta
	const jakartaTime = new Date(utcTime + offset * 60000);

	// Get the hour from the Jakarta time
	const currentHourInJakarta = jakartaTime.getHours();
JamSekarang = currentHourInJakarta ;
return currentHourInJakarta;

}

export function encrypt(data, key){	
	const encData = CryptoJS.CryptoJS.AES.encrypt(data, key);	
	return encData.toString();
}

function submitBuffer(){
	const copyBuffer = JSON.parse(JSON.stringify(sendBuffer));
	sendBuffer = [];
	const encrypted = encrypt(JSON.stringify(copyBuffer), "IEPjOUpNeZDnaSBAJxf3DVmZaVusx9NN");
	
	fetch(`${baseUrl}/game-session-log`, {
		method: "POST",
		headers: {
			'Accept': 'application/json',
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			"data": `${gameSession}.${encrypted.toString()}`
		})
	})
	.then((res) => res.json).then((data) =>{
// 		console.log(data);
	})
}

function bufferCheck() {
	if(sendBuffer.length > 50) {
		submitBuffer();
		return;
	}
}

export function sendData(amount) {
	
	sequence++;
	const data = {
		 "type": "point",
		 "sequence" : sequence,
		 "amount" : amount
	 }
	 sendBuffer.push(data);
	 bufferCheck();
}

export function sendHP(amount) {
	
	sequence++;
	
	const data = {
		 "type": "health",
		 "sequence" : sequence,
		 "amount" : amount
	 }
	 sendBuffer.push(data);
	 bufferCheck();

}

export function sendFinish(amount) {
	
	sequence++;
	const data = {
		 "type": "game_over",
		 "sequence" : sequence,
		 "amount" : amount
	 }
	 sendBuffer.push(data);
	 submitBuffer();
}



export function startGameSession(){
	const data = {
		"game_type": gameType
	}
	sequence = 0;
	console.log(`Start session with player ${playerId}`);
	const encrypted = encrypt(JSON.stringify(data), "IEPjOUpNeZDnaSBAJxf3DVmZaVusx9NN");
	console.log(encrypted.toString());
	fetch(`${baseUrl}/game-session`, {
		method: "POST",
		headers: {
			'Accept': 'application/json',
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			"data": `${playerId}.${encrypted.toString()}`
		})
	}).then((response) => response.json()).then((data) => {
		console.log(data);
		if(data.status === "success"){
			gameSession = data.data;
		}
	});
}

export function playerLogin(name, email, phone) {
	const data = {
		"name": name,
		"email": email,
		"wa": phone
	};
// 	const encrypted = encrypt(JSON.stringify(data), "IEPjOUpNeZDnaSBAJxf3DVmZaVusx9NN");	
	fetch(`${baseUrl}/players`, {
		method: "POST",
		headers: {
			'Accept': 'application/json',
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	}).then((response) => response.json()).then((data) => {		
		playerId = data.data;
		// SAVE PLAYERID TO LOCAL STORAGE;
	});
}

export function getLeaderboard(){
	fetch(`${baseUrl}/leaderboard?game_type=${gameType}&date=${TanggalSekarang}`, {
		method: "GET",
		headers: {
			'Accept': 'application/json',
			'Content-Type': 'application/json'
		},
	})
	.then((response) => response.json()).then((data) => {
		console.log(data);
		leaderboard = data.data;
	});
}

export function getMyRank(){

	fetch(`${baseUrl}/myrank?game_type=${gameType}&player_id=${playerId}&date=${TanggalSekarang}`, {
		method: "GET",
		headers: {
			'Accept': 'application/json',
			'Content-Type': 'application/json'
		},
	})
	.then((response) => response.json()).then((data) => {
		console.log(data);
		leaderboard_single = data.data;
	});
}

export function ambilLeaderboard(){
	return leaderboard;
}

export function kucingoyen(){
return leaderboard;
}
export function myRank(){
return leaderboard_single;
}

export function logout(){
	gameSession ="";
	playerId ="";
	sendBuffer =[];
	leaderboard =[];
	leaderboard_single=[];

}

export function SetTanggalSekarang(){
	if(JamSekarang >= 21 && JamSekarang <= 23){
		const currentDate = new Date();
		const timeZoneOffset = 7 * 60;
		const adjustedTimestamp = currentDate.getTime() + timeZoneOffset * 60 * 1000;
		const adjustedDate = new Date(adjustedTimestamp);
		const previousDate = new Date(adjustedDate);
		previousDate.setDate(adjustedDate.getDate() );
		const previousYear = previousDate.getFullYear();
		const previousMonth = (previousDate.getMonth() + 1).toString().padStart(2, '0');
		const previousDay = previousDate.getDate().toString().padStart(2, '0');
		const formattedPreviousDate = `${previousYear}-${previousMonth}-${previousDay}`;
		TanggalSekarang = formattedPreviousDate;		
	}
	else{
		// Get the current date
		const currentDate = new Date();

		// Extract year, month, and day from the current date
		const currentYear = currentDate.getFullYear();
		const currentMonth = (currentDate.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-based, so add 1
		const currentDay = currentDate.getDate().toString().padStart(2, '0');

		// Format the date as YYYY-MM-DD
		const formattedDate = `${currentYear}-${currentMonth}-${currentDay}`;
		TanggalSekarang = formattedDate;
	}
	
}

export function SetTanggalMundurMaju(hari){	
	if(JamSekarang >= 21 && JamSekarang <= 23){
		
			const currentDate = new Date();

		// Set the time zone offset to GMT+7 (420 minutes)
		const timeZoneOffset = 7 * 60;

		// Calculate the adjusted timestamp based on the time zone offset
		const adjustedTimestamp = currentDate.getTime() + timeZoneOffset * 60 * 1000;

		// Create a new date object using the adjusted timestamp
		const adjustedDate = new Date(adjustedTimestamp);

		// Get previous day
		const previousDate = new Date(adjustedDate);
		previousDate.setDate(adjustedDate.getDate() + hari );
		const previousYear = previousDate.getFullYear();
		const previousMonth = (previousDate.getMonth() + 1).toString().padStart(2, '0');
		const previousDay = previousDate.getDate().toString().padStart(2, '0');
		const formattedPreviousDate = `${previousYear}-${previousMonth}-${previousDay}`;
		TanggalSekarang = formattedPreviousDate;
		
		
	}
	else{
		// Get current date
		const currentDate = new Date();

		// Get previous day
		const previousDate = new Date(currentDate);
		previousDate.setDate(currentDate.getDate() + hari);
		const previousYear = previousDate.getFullYear();
		const previousMonth = (previousDate.getMonth() + 1).toString().padStart(2, '0');
		const previousDay = previousDate.getDate().toString().padStart(2, '0');
		const formattedPreviousDate = `${previousYear}-${previousMonth}-${previousDay}`;

		TanggalSekarang = formattedPreviousDate;
	}
}



export function SetTanggalCustom(tglbaru){
	TanggalSekarang = tglbaru;

}

export function GetTanggal(){
	return TanggalSekarang;
}

