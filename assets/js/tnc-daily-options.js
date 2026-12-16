/* TNC Daily Report — ตัวเลือกกลาง ใช้ร่วมกันทั้งหน้ากรอกรายงานและหน้า History
   value = ค่าที่เก็บลงฐานข้อมูล (คงค่าเดิมทั้งหมด ข้อมูลเก่าไม่เพี้ยน)
   label = ข้อความที่แสดงบนหน้าจอ / ใน Export Excel */
window.TNC_DAILY = (function(){
  const options = {
    repair_types: [
      {value:"ครีบ", label:"ครีบ"},
      {value:"ค่าNG ,JIG NG", label:"ค่า NG, JIG NG"},
      {value:"อะไหล่ชำรุด", label:"อะไหล่ชำรุด"},
      {value:"รอย", label:"รอย"},
      {value:"Guide หัก,Guide ติด", label:"Guide หัก, Guide ติด"},
      {value:"อื่นๆ", label:"อื่นๆ", other:true}
    ],
    problem_causes: [
      {value:"Punch แตก,หัก,บิ่น", label:"Punch แตก, หัก, บิ่น"},
      {value:"DIE แตก,หัก,บิ่น", label:"DIE แตก, หัก, บิ่น"},
      {value:"ปั้มซ้ำ", label:"ปั้มซ้ำ"},
      {value:"วางไม่ตรงGUIDE", label:"วางไม่ตรง GUIDE"},
      {value:"ไม่มี", label:"ไม่มี", exclusive:true},
      {value:"อื่นๆ", label:"อื่นๆ", other:true}
    ],
    repair_actions: [
      {value:"เปลี่ยนของใหม่", label:"เปลี่ยนอะไหล่ใหม่"},
      {value:"ถอดล้าง+ปรับระดับ", label:"ปรับ Insert"},
      {value:"เปลี่ยนเม็ด", label:"Grinding Punch"},
      {value:"ล้างทำความสะอาด", label:"Grinding DIE"},
      {value:"เปลี่ยนแหวนรอง", label:"เชื่อม Insert Punch"},
      {value:"เปลี่ยนขอบพลาสติก", label:"เชื่อม Insert DIE"},
      {value:"อื่นๆ - ระบุ", label:"อื่นๆ (ระบุ)", other:true}
    ]
  };

  /* ตารางพนักงานสำหรับดึงชื่อช่างจากรหัส — ปรับให้ตรงกับตารางเดิมในฐานข้อมูล */
  const employee = {
    table: "tnc_employees",
    codeColumn: "employee_code",
    nameColumns: ["full_name"]   // ถ้าแยกชื่อ/สกุล ใช้ ["first_name","last_name"]
  };

  function labelFor(group, value){
    const list = options[group] || [];
    const hit = list.find(o => o.value === value);
    if(hit) return hit.label;
    const other = list.find(o => o.other && String(value).startsWith(o.value + ":"));
    if(other) return other.label.replace(/\s*\(ระบุ\)/,"") + ":" + String(value).slice(other.value.length + 1);
    return String(value);
  }
  function labels(group, arr){
    return Array.isArray(arr) ? arr.map(v => labelFor(group, v)) : [];
  }
  return {options, employee, labelFor, labels};
})();
