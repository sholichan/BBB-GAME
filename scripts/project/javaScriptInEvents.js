import * as Encrypt from "./encrypt.js";

const scriptsInEvents = {

	async E_hasilscore_Event6_Act3(runtime, localVars)
	{
		Encrypt.getLeaderboard();
	},

	async E_hasilscore_Event6_Act5(runtime, localVars)
	{
		Encrypt.getMyRank();
	},

	async E_hasilscore_Event14_Act1(runtime, localVars)
	{
		localVars.SaveLeaderboard = Encrypt.ambilLeaderboard();
		localVars.SaveTulisan = Encrypt.kucingoyen();
		localVars.SaveMyRank = Encrypt.myRank();
	},

	async E_game_Event47_Act3(runtime, localVars)
	{
		Encrypt.sendData(100);
	},

	async E_game_Event50_Act3(runtime, localVars)
	{
		Encrypt.sendData(-100);
	},

	async E_game_Event76_Act10(runtime, localVars)
	{
		Encrypt.sendFinish(1);
	},

	async E_game_Event81_Act7(runtime, localVars)
	{
		Encrypt.sendHP(-1);
	},

	async E_leaderboard_Event1_Act4(runtime, localVars)
	{
		Encrypt.GetJamSekarang();
		
	},

	async E_leaderboard_Event1_Act6(runtime, localVars)
	{
		Encrypt.SetTanggalSekarang();
	},

	async E_leaderboard_Event1_Act9(runtime, localVars)
	{
		Encrypt.getLeaderboard();
		
	},

	async E_leaderboard_Event1_Act11(runtime, localVars)
	{
		Encrypt.getMyRank();
	},

	async E_leaderboard_Event3_Act1(runtime, localVars)
	{
		localVars.SaveTanggal = Encrypt.GetTanggal();
	},

	async E_leaderboard_Event3_Act3(runtime, localVars)
	{
		localVars.SaveJam = Encrypt.GetJamSekarang();
	},

	async E_leaderboard_Event4_Act1(runtime, localVars)
	{
		localVars.SaveLeaderboard = Encrypt.ambilLeaderboard();
		localVars.SaveTulisan = Encrypt.kucingoyen();
		localVars.SaveMyRank = Encrypt.myRank();
	},

	async E_leaderboard_Event34_Act1(runtime, localVars)
	{
		localVars.SaveLeaderboard = Encrypt.ambilLeaderboard();
		localVars.SaveTulisan = Encrypt.kucingoyen();
		localVars.SaveMyRank = Encrypt.myRank();
	},

	async E_leaderboard_Event39_Act6(runtime, localVars)
	{
		Encrypt.GetJamSekarang();
		
	},

	async E_leaderboard_Event39_Act7(runtime, localVars)
	{
		Encrypt.SetTanggalMundurMaju(localVars.tglNambah);
	},

	async E_leaderboard_Event40_Act1(runtime, localVars)
	{
		localVars.SaveTanggal = Encrypt.GetTanggal();
	},

	async E_leaderboard_Event40_Act4(runtime, localVars)
	{
		Encrypt.getLeaderboard();
		
	},

	async E_leaderboard_Event40_Act6(runtime, localVars)
	{
		Encrypt.getMyRank();
	},

	async E_leaderboard_Event45_Act6(runtime, localVars)
	{
		Encrypt.GetJamSekarang();
		
	},

	async E_leaderboard_Event45_Act7(runtime, localVars)
	{
		Encrypt.SetTanggalMundurMaju(localVars.tglNambah);
	},

	async E_leaderboard_Event46_Act1(runtime, localVars)
	{
		localVars.SaveTanggal = Encrypt.GetTanggal();
	},

	async E_leaderboard_Event46_Act4(runtime, localVars)
	{
		Encrypt.getLeaderboard();
		
	},

	async E_leaderboard_Event46_Act6(runtime, localVars)
	{
		Encrypt.getMyRank();
	},

	async E_mainmenu_Event3_Act7(runtime, localVars)
	{
		Encrypt.getLeaderboard();
	},

	async E_mainmenu_Event3_Act9(runtime, localVars)
	{
		Encrypt.getMyRank();
	},

	async E_mainmenu_Event5_Act1(runtime, localVars)
	{
		localVars.SaveLeaderboard = Encrypt.ambilLeaderboard();
		localVars.SaveTulisan = Encrypt.kucingoyen();
		localVars.SaveMyRank = Encrypt.myRank();
	},

	async E_mainmenu_Event11_Act4(runtime, localVars)
	{
		Encrypt.logout();
	},

	async E_inputawal_Event7_Act12(runtime, localVars)
	{
		Encrypt.playerLogin(localVars.SaveNama,localVars.SaveEmail,localVars.SaveNo);
	},

	async E_inputawal_Event7_Act14(runtime, localVars)
	{
		Encrypt.getLeaderboard();
		Encrypt.getMyRank();
	},

	async E_inputawal_Event9_Act2(runtime, localVars)
	{
		Encrypt.SetTanggalSekarang();
	},

	async E_inputawal_Event14_Act12(runtime, localVars)
	{
		Encrypt.playerLogin(localVars.SaveNama1,localVars.SaveEmail1,localVars.SaveNo1);
	},

	async E_inputawal_Event14_Act14(runtime, localVars)
	{
		Encrypt.getLeaderboard();
		Encrypt.getMyRank();
	},

	async E_pilihkarakter_Event1_Act5(runtime, localVars)
	{
		Encrypt.startGameSession();
	}
};

globalThis.C3.JavaScriptInEvents = scriptsInEvents;
