import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getFunds } from "../api";
import { biharDistricts } from "../constants/biharDistricts";
import { biharBlocks } from "../constants/biharBlocks";

export default function Funds() {
  const navigate = useNavigate();

  const [fundSummary, setFundSummary] = useState({ received: 0, spent: 0 });
  const [fundHistory, setFundHistory] = useState([]);
  const [districtFunds, setDistrictFunds] = useState([]);
  const [blockFunds, setBlockFunds] = useState([]);
  const [districtFundsData, setDistrictFundsData] = useState([]);
  const [blockFundsData, setBlockFundsData] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedBlock, setSelectedBlock] = useState("");

  /* ===============================
     🔥 LOAD DATA FROM STATE ADMIN
     =============================== */
  const loadFundsFromAdmin = async () => {
    try {
      const funds = await getFunds();

      let received = 0;
      let spent = 0;

      const districtMap = {};
      const blockMap = {};
      const history = [];

      funds.forEach((f) => {
        received += f.amount;
        if (f.status === "spent") spent += f.amount;

        // District aggregation
        districtMap[f.district] = (districtMap[f.district] || 0) + f.amount;

        // Block aggregation (optional)
        if (f.block) {
          blockMap[f.block] = (blockMap[f.block] || 0) + f.amount;
        }

        // History
        history.push({
          date: f.createdAt,
          amount: f.amount,
          type: f.status === "spent" ? "spent" : "received",
        });
      });

      setFundSummary({ received, spent });
      setFundHistory(history);

      setDistrictFundsData(
        Object.keys(districtMap).map((d) => ({
          name: d,
          amount: districtMap[d],
        }))
      );

      setBlockFundsData(
        Object.keys(blockMap).map((b) => ({
          name: b,
          amount: blockMap[b],
        }))
      );
    } catch (err) {
      console.error("Failed to load funds", err);
    }
  };

  /* ===============================
     📍 DISTRICT LEVEL
     =============================== */
  const fetchDistrictFunds = async (district) => {
    const funds = await getFunds();
    const filtered = funds.filter((f) => f.district === district);

    setDistrictFunds(
      filtered.map((f) => ({
        panchayat: f.schemeName,
        received: f.amount,
        spent: f.status === "spent" ? f.amount : 0,
      }))
    );
  };

  /* ===============================
     🧱 BLOCK LEVEL
     =============================== */
  const fetchBlockFunds = async (block) => {
    const funds = await getFunds();
    const filtered = funds.filter((f) => f.block === block);

    setBlockFunds(
      filtered.map((f) => ({
        panchayat: f.schemeName,
        received: f.amount,
        spent: f.status === "spent" ? f.amount : 0,
      }))
    );
  };

  useEffect(() => {
    loadFundsFromAdmin();
  }, []);

  useEffect(() => {
    if (selectedDistrict) fetchDistrictFunds(selectedDistrict);
  }, [selectedDistrict]);

  useEffect(() => {
    if (selectedBlock) fetchBlockFunds(selectedBlock);
  }, [selectedBlock]);

  /* ===============================
     🧩 UI COMPONENTS
     =============================== */
  const SummaryCard = ({ title, amount, color }) => (
    <div className="bg-white p-6 rounded shadow text-center">
      <h3 className="text-gray-600">{title}</h3>
      <p className={`text-3xl font-bold ${color}`}>₹{amount.toLocaleString()}</p>
    </div>
  );

  const BarChart = ({ title, data }) => {
    const max = Math.max(...data.map((d) => d.amount), 1);
    return (
      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        {data.map((d, i) => (
          <div key={i} className="mb-2">
            <div className="flex justify-between text-sm">
              <span>{d.name}</span>
              <span>₹{(d.amount / 100000).toFixed(1)}L</span>
            </div>
            <div className="bg-gray-200 h-3 rounded">
              <div
                className="bg-blue-500 h-3 rounded"
                style={{ width: `${(d.amount / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  };

  /* ===============================
     🚀 RENDER
     =============================== */
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8">
        Funds & Budget Dashboard
      </h1>

      {/* Summary */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <SummaryCard title="Total Received" amount={fundSummary.received} color="text-green-600" />
        <SummaryCard title="Total Spent" amount={fundSummary.spent} color="text-red-600" />
        <SummaryCard
          title="Balance"
          amount={fundSummary.received - fundSummary.spent}
          color="text-blue-600"
        />
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <select
          className="p-3 border rounded"
          value={selectedDistrict}
          onChange={(e) => setSelectedDistrict(e.target.value)}
        >
          <option value="">Select District</option>
          {biharDistricts.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>

        <select
          className="p-3 border rounded"
          value={selectedBlock}
          onChange={(e) => setSelectedBlock(e.target.value)}
        >
          <option value="">Select Block</option>
          {biharBlocks.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>

      {/* Panchayat Views */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {districtFunds.length > 0 && (
          <BarChart title={`Panchayat Funds (${selectedDistrict})`} data={districtFunds.map(d => ({ name: d.panchayat, amount: d.received }))} />
        )}
        {blockFunds.length > 0 && (
          <BarChart title={`Block Funds (${selectedBlock})`} data={blockFunds.map(b => ({ name: b.panchayat, amount: b.received }))} />
        )}
      </div>

      {/* Aggregated Charts */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <BarChart title="District-wise Funds" data={districtFundsData} />
        <BarChart title="Block-wise Funds" data={blockFundsData} />
      </div>

      <div className="text-center">
        <button
          onClick={() => navigate("/dashboard")}
          className="px-6 py-3 bg-blue-600 text-white rounded"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
