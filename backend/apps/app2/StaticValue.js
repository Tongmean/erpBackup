const matUnitPrefixes = [
    {
      matunitprefix: "01",
      familyname: "Finished goods"
    //   description: "Saleable items, POS and sales order SKUs"
    },
    {
      matunitprefix: "02",
      familyname: "Raw materials"
    //   description: "Ingredients and basic commodities consumed in production"
    },
    {
      matunitprefix: "03",
      familyname: "MRO Unit",
    //   description: ""
    },
    {
      matunitprefix: "04",
      familyname: "Packaging mat",
    //   description: ""
    },
    {
      matunitprefix: "05",
      familyname: "Work in process",
    //   description: ""
    },
    {
      matunitprefix: "0U",
      familyname: "Asset SKU-Unit",
    //   description: ""
    },
    {
      matunitprefix: "GK",
      familyname: "Non Product Unit",
    //   description: ""
    },
    {
      matunitprefix: "GR",
      familyname: "Assembly Unit",
    //   description: ""
    }
  ];
const inventoryPrefixes =[
  {
    "code": "DRA",
    "meaning": "Inventory Production Goods Received",
    "usage": "รับ WIP เข้าระบบ",
    "company": "ACI"
  },
  {
    "code": "DRC",
    "meaning": "Inventory Production Goods Received",
    "usage": "รับ WIP เข้าระบบ",
    "company": "CPI"
  },
  {
    "code": "DTA",
    "meaning": "Inventory Production MAT Return",
    "usage": "คืนของจากผลิต",
    "company": "ACI"
  },
  {
    "code": "DTC",
    "meaning": "Inventory Production MAT Return",
    "usage": "คืนของจากผลิต",
    "company": "CPI"
  },
  {
    "code": "DTT",
    "meaning": "Inventory Production MAT Return",
    "usage": "",
    "company": ""
  },
  {
    "code": "DTU",
    "meaning": "Inventory Production MAT Return",
    "usage": "",
    "company": ""
  },
  {
    "code": "DUA",
    "meaning": "Inventory Production MAT Usages",
    "usage": "เบิกใช้ /การเปลี่ยนแปลง/แก้ไขผลิตภัณฑ์สำเร็จรูป (FG)",
    "company": "ACI"
  },
  {
    "code": "DUAN",
    "meaning": "Inventory Production MAT Usages",
    "usage": "",
    "company": ""
  },
  {
    "code": "DUC",
    "meaning": "Inventory Production MAT Usages",
    "usage": "เบิกใช้ /การเปลี่ยนแปลง/แก้ไขผลิตภัณฑ์สำเร็จรูป (FG)",
    "company": "CPI"
  },
  {
    "code": "DUT",
    "meaning": "Inventory Production MAT Usages",
    "usage": "",
    "company": ""
  },
  {
    "code": "DUU",
    "meaning": "Inventory Production MAT Usages",
    "usage": "",
    "company": ""
  },
  {
    "code": "IIA",
    "meaning": "Inventory Adjust IN",
    "usage": "รับเข้าโดยไม่ทราย Lot จะเข้าไป Lot ล่าสุด",
    "company": "ACI"
  },
  {
    "code": "IIC",
    "meaning": "Inventory Adjust IN",
    "usage": "รับเข้าโดยไม่ทราย Lot จะเข้าไป Lot ล่าสุด",
    "company": "CPI"
  },
  {
    "code": "IMA",
    "meaning": "Inventory Move",
    "usage": "ย้ายคลัง / ย้ายตำแหน่ง Location",
    "company": "ACI"
  },
  {
    "code": "IMC",
    "meaning": "Inventory Move",
    "usage": "ย้ายคลัง / ย้ายตำแหน่ง Location",
    "company": "CPI"
  },
  {
    "code": "IMU",
    "meaning": "Inventory Move",
    "usage": "",
    "company": ""
  },
  {
    "code": "INA",
    "meaning": "Inventory Opening Balance",
    "usage": "รับโดยไม่ทราบ Lot ไม่มีราคา / รับวัถุดิบตัวอย่าง / รับทรัพย์สินของลูกค้า",
    "company": "ACI"
  },
  {
    "code": "INC",
    "meaning": "Inventory Opening Balance",
    "usage": "รับโดยไม่ทราบ Lot ไม่มีราคา / รับวัถุดิบตัวอย่าง / รับทรัพย์สินของลูกค้า",
    "company": "CPI"
  },
  {
    "code": "IOA",
    "meaning": "Inventory Adjust OUT",
    "usage": "นำยอดออกจากระบบ /การเปลี่ยนแปลง/แก้ไขวัถุดิบและผลิตภัณฑ์กึ่งสำเร็จรูป(ผ้าเบรก)",
    "company": "ACI"
  },
  {
    "code": "IOC",
    "meaning": "Inventory Adjust OUT",
    "usage": "นำยอดออกจากระบบ /การเปลี่ยนแปลง/แก้ไขวัถุดิบและผลิตภัณฑ์กึ่งสำเร็จรูป(ผ้าเบรก)",
    "company": "CPI"
  },
  {
    "code": "IOCB",
    "meaning": "Inventory Adjust OUT",
    "usage": "",
    "company": ""
  },
  {
    "code": "IOU",
    "meaning": "Inventory Adjust OUT",
    "usage": "",
    "company": ""
  },
  {
    "code": "ISA",
    "meaning": "Inventory Sales",
    "usage": "บัญชีเปิดบิลขาย ( Processed Lot . ที่จะเปิดบิลขาย )",
    "company": "ACI"
  },
  {
    "code": "ISAN",
    "meaning": "Inventory Sales",
    "usage": "",
    "company": "ACI"
  },
  {
    "code": "ISC",
    "meaning": "Inventory Sales",
    "usage": "บัญชีเปิดบิลขาย ( Processed Lot . ที่จะเปิดบิลขาย )",
    "company": "CPI"
  },
  {
    "code": "ISCN",
    "meaning": "Inventory Sales",
    "usage": "",
    "company": "CPI"
  },
  {
    "code": "IST",
    "meaning": "Inventory Sales",
    "usage": "",
    "company": ""
  },
  {
    "code": "ITA",
    "meaning": "Inventory Sales Return",
    "usage": "นำยอดขายคืนกลับเข้าคลัง/คืนของชำรุด",
    "company": "ACI"
  },
  {
    "code": "ITAN",
    "meaning": "Inventory Sales Return",
    "usage": "",
    "company": "ACI"
  },
  {
    "code": "ITC",
    "meaning": "Inventory Sales Return",
    "usage": "นำยอดขายคืนกลับเข้าคลัง/คืนของชำรุด",
    "company": "CPI"
  },
  {
    "code": "ITCN",
    "meaning": "Inventory Sales Return",
    "usage": "",
    "company": "CPI"
  },
  {
    "code": "MCA",
    "meaning": "Inventory MAT Change",
    "usage": "เปลี่ยนแปลงหน่วย * แต่ต่อง lot เดียวกัน ไม่งั้นราคาเปลี่ยน / สร้าง Lot ใหม่",
    "company": "ACI"
  },
  {
    "code": "MCC",
    "meaning": "Inventory MAT Change",
    "usage": "เปลี่ยนแปลงหน่วย * แต่ต่อง lot เดียวกัน ไม่งั้นราคาเปลี่ยน / สร้าง Lot ใหม่",
    "company": "CPI"
  },
  {
    "code": "MCU",
    "meaning": "Inventory MAT Change",
    "usage": "",
    "company": "UNT (HQ_NEW)"
  },
  {
    "code": "MRA",
    "meaning": "Inventory MAT Received",
    "usage": "รับวัถุดิบ",
    "company": "ACI"
  },
  {
    "code": "MRC",
    "meaning": "Inventory MAT Received",
    "usage": "รับวัถุดิบ",
    "company": "CPI"
  },
  {
    "code": "MRT",
    "meaning": "Inventory MAT Received",
    "usage": "",
    "company": "UNT (B1_NEW)"
  },
  {
    "code": "MRU",
    "meaning": "Inventory MAT Received",
    "usage": "",
    "company": "UNT (HQ_NEW)"
  },
  {
    "code": "MTA",
    "meaning": "Inventory MAT Return",
    "usage": "ทำใบลดหนี้ ( เอาของออกจากระบบ )",
    "company": "ACI"
  },
  {
    "code": "MTC",
    "meaning": "Inventory MAT Return",
    "usage": "ทำใบลดหนี้ ( เอาของออกจากระบบ )",
    "company": "CPI"
  },
  {
    "code": "PRC",
    "meaning": "Production Request",
    "usage": "ช่อง Source ใช้ในระบบ MRP = Production Request",
    "company": "CPI"
  }
]
  
  module.exports = {
    matUnitPrefixes,
    inventoryPrefixes
  };