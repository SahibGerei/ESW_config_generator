export default function SwitchForm({ onSubmit }) {
  return (
    <form
      onSubmit={e => { e.preventDefault(); const data = Object.fromEntries(new FormData(e.target)); onSubmit(data) }}
      className="form-stack"
    >
      <h2 className="lg-heading text-center">Введите данные для создания конфигурации</h2>

      <label className="lg-label" htmlFor="sysname">Наименование оборудования</label>
      <input id="sysname" name="sysname" placeholder="Sysname" className="input-glass" />

      <label className="lg-label" htmlFor="vlan">Сетевые настройки</label>
      <input id="vlan" type="number" inputMode="numeric" pattern="[0-9]*" min={2} max={4094} name="vlan" placeholder="VLAN управления, от 2 до 4094" className="input-glass" />
      <input aria-label="IP-адрес" type="text" pattern="[0-9.]*" name="ip" placeholder="IP-Address, например 10.10.0.1" className="input-glass" />
      <input aria-label="Маска подсети" type="text" name="mask" placeholder="Subnet Mask, например 255.255.255.0 или /30 для N3COM" className="input-glass" />
      <input aria-label="Шлюз" type="text" pattern="[0-9.]*" name="gw" placeholder="Gateway, например 10.10.0.1" className="input-glass" />

      <label className="lg-label" htmlFor="portType">Настройки порта управления</label>
      <select id="portType" name="portType" className="select-container">
        <option>Ethernet</option>
        <option>GigabitEthernet</option>
      </select>
      <input aria-label="Номер порта" type="text" pattern="^([0-9]+/){1,2}[0-9]+$" name="port" placeholder="Номер порта, например 1/0/1" className="input-glass" />

      <div className="note">
        <h2>Примечание</h2>
        <div className="note-line"><span className="vendor">Huawei:</span> 0/0/*</div>
        <div className="note-line"><span className="vendor">H3C/N3COM:</span> 1/0/*</div>
        <div className="note-line"><span className="vendor">MAIPU IS230:</span> 0/0/*</div>
        <div className="note-line"><span className="vendor">MAIPU S3230:</span> 0/*</div>
        <div className="note-line explanation">* — порядковый номер порта, например 0/0/1</div>
      </div>

      <label className="lg-label" htmlFor="switchType">Выберите производителя оборудования</label>
      <select id="switchType" name="switchType" className="select-container">
        <option>Huawei</option>
        <option>H3C</option>
        <option>N3COM</option>
        <option>MAIPU_is230</option>
        <option>MAIPU_s3230</option>
        <option>ELTEX_MES3300</option>
      </select>

      <button type="submit" className="btn btn-primary w-full">Сформировать конфигурацию</button>
    </form>
  )
}
