import React, { useCallback, useEffect, useState } from "react";
import { Paper, Typography, Box, useMediaQuery } from "@mui/material";
import SpotRate from "../components/SpotRate";
import NewsTicker from "../components/News";

import {
  fetchSpotRates,
  fetchServerURL,
  fetchNews,
  fetchTVScreenData,
} from "../api/api";
import io from "socket.io-client";
import { useSpotRate } from "../context/SpotRateContext";
import mainLogo from "/images/logo.svg";
import SystemClock from "../components/SystemClock";
import WorldClockHorizontal from "../components/WorldClock";
// import CommodityTable from "../components/CommodityTable";
import GoldSlider from "../components/GoldSlider";
import BuyerSeller from "../components/BuyerSeller";
import PoweredByAurify from "../components/PoweredByAurify";

function TvScreen() {
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [dateTime, setDateTime] = useState(new Date());
  const [serverURL, setServerURL] = useState("");
  const [news, setNews] = useState([]);
  const [marketData, setMarketData] = useState({});
  const [commodities, setCommodities] = useState([]);
  const [goldBidSpread, setGoldBidSpread] = useState("");
  const [goldAskSpread, setGoldAskSpread] = useState("");
  const [silverBidSpread, setSilverBidSpread] = useState("");
  const [silverAskSpread, setSilverAskSpread] = useState("");
  const [symbols, setSymbols] = useState(["GOLD", "SILVER"]);
  const [error, setError] = useState(null);

  const { updateMarketData } = useSpotRate();

  const adminId = import.meta.env.VITE_APP_ADMIN_ID;

  // updateMarketData(
  //   marketData,
  //   goldBidSpread,
  //   goldAskSpread,
  //   silverBidSpread,
  //   silverAskSpread,
  // );
  useEffect(() => {
    updateMarketData(
      marketData,
      goldBidSpread,
      goldAskSpread,
      silverBidSpread,
      silverAskSpread,
    );
  }, [
    marketData,
    goldBidSpread,
    goldAskSpread,
    silverBidSpread,
    silverAskSpread,
  ]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [spotRatesRes, serverURLRes, newsRes] = await Promise.all([
          fetchSpotRates(adminId),
          fetchServerURL(),
          fetchNews(adminId),
        ]);

        // Handle Spot Rates
        const {
          commodities,
          goldBidSpread,
          goldAskSpread,
          silverBidSpread,
          silverAskSpread,
        } = spotRatesRes.data.info;
        setCommodities(commodities);
        setGoldBidSpread(goldBidSpread);
        setGoldAskSpread(goldAskSpread);
        setSilverBidSpread(silverBidSpread);
        setSilverAskSpread(silverAskSpread);

        // Handle Server URL
        const { serverURL } = serverURLRes.data.info;
        setServerURL(serverURL);

        // Handle News
        setNews(newsRes.data.news.news);
      } catch (error) {
        setError("An error occurred while fetching data");
      }
    };

    fetchData();

    // Fetch TV screen data (you can leave this as a separate call)
    fetchTVScreenData(adminId)
      .then((response) => {
        if (response.status === 200) {
          // Allow TV screen view
          setShowLimitModal(false);
        }
      })
      .catch((error) => {
        if (error.response && error.response.status === 403) {
          setShowLimitModal(true); // Show the modal on 403 status
        } else {
          console.error("Error:", error.message);
          alert("An unexpected error occurred.");
        }
      });
  }, [adminId]);

  // Function to Fetch Market Data Using Socket
  useEffect(() => {
    if (serverURL) {
      const socket = io(serverURL, {
        query: { secret: import.meta.env.VITE_APP_SOCKET_SECRET_KEY },
        transports: ["websocket"],
        withCredentials: true,
      });

      socket.on("connect", () => {
        socket.emit("request-data", symbols);
      });

      socket.on("disconnect", () => {});

      // socket.on("market-data", (data) => {
      //   if (data && data.symbol) {
      //     setMarketData((prevData) => ({
      //       ...prevData,
      //       [data.symbol]: {
      //         ...prevData[data.symbol],
      //         ...data,
      //       },
      //     }));
      //   } else {
      //     console.warn("Received malformed market data:", data);
      //   }
      // });

      socket.on("market-data", (data) => {
        if (Array.isArray(data)) {
          data.forEach((item) => {
            if (item.symbol) {
              setMarketData((prev) => ({
                ...prev,
                [item.symbol]: {
                  ...prev[item.symbol],
                  ...item,
                },
              }));
            }
          });
        } else if (data && data.symbol) {
          setMarketData((prev) => ({
            ...prev,
            [data.symbol]: {
              ...prev[data.symbol],
              ...data,
            },
          }));
        } else {
          console.warn("Received malformed market data:", data);
        }
      });

      socket.on("error", (error) => {
        console.error("WebSocket error:", error);
        setError("An error occurred while receiving data");
      });

      // Cleanup function to disconnect the socket
      return () => {
        socket.disconnect();
      };
    }
  }, [serverURL, symbols]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkWidth = () => {
      setIsMobile(window.screen.width <= 100); // 🔥 screen.width ignores zoom
    };

    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        color: "white",
        pb: { xs: "0", md: "3vw" },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#000",
      }}
    >
      <Box
        sx={{
          position: "fixed",
          left: "00%",
          bottom: "0%",
          height: "100%", // better than %
          width: "100%", // better than %
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src="/images/background.png"
          alt="background"
          sx={{
            height: "100%",
            width: "100%",
            objectFit: "cover",
            // transform: "scaleX(-1)",
          }}
        />
      </Box>

      {/* Main Content Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          columnGap: { xs: "0", md: "2.5vw" },
          rowGap: { xs: "18px", md: "1.2vw" },
          alignItems: "center",
          zIndex: 1,
          position: "relative",
          width: "100%",
          padding: { xs: "20px 4vw 10px 4vw", md: "1.5vw 2.5vw 0.5vw 2.5vw" },
        }}
      >
        {/* Row 1 Left: World Clock & System Clock */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: { xs: "12px", md: "1vw" },
            width: "100%",
          }}
        >
          <WorldClockHorizontal />
          <SystemClock />
        </Box>

        {/* Row 1 Right: Brand Logo */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            order: { xs: -1, md: 0 },
          }}
        >
          <Box
            sx={{
              height: "auto",
              width: { xs: "50vw", sm: "26vw" },
            }}
          >
            <img src={mainLogo} alt="Malofu Gold & Diamonds" className="object-contain w-full" />
          </Box>
        </Box>

        {/* Row 2 Left: SpotRate */}
        <Box
          sx={{
            width: "100%",
            alignSelf: "stretch",
            display: "flex",
            alignItems: "center",
          }}
        >
          <SpotRate />
        </Box>

        {/* Row 2 Right: GoldSlider (aligned horizontally & matched in height to SpotRate) */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            alignSelf: "stretch",
            minHeight: { xs: "55vw", md: "20vw" },
          }}
        >
          <Box
            sx={{
              position: { xs: "relative", md: "absolute" },
              inset: { md: 0 },
              width: "100%",
              height: { xs: "55vw", md: "100%" },
            }}
          >
            <GoldSlider />
          </Box>
        </Box>

        {/* Row 3: Powered by Aurify */}
        <Box
          sx={{
            gridColumn: { xs: "1", md: "1 / -1" },
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
          }}
        >
          <PoweredByAurify />
        </Box>
      </Box>

      {/* Bottom News Ticker */}
      <Box
        sx={{
          mt: { xs: "16px", md: "0" },
          position: { xs: "unset", md: "fixed" },
          zIndex: 1,
          bottom: 0,
          width: "100%",
          left: 0,
        }}
      >
        <NewsTicker newsItems={news} />
      </Box>
    </Box>
  );
}

export default TvScreen;
