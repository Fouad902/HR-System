"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateDepartmentDto = void 0;
const create_department_dto_1 = require("./create-department.dto");
const mapped_types_1 = require("@nestjs/mapped-types");
class UpdateDepartmentDto extends (0, mapped_types_1.PartialType)(create_department_dto_1.CreateDepartmentDto) {
}
exports.UpdateDepartmentDto = UpdateDepartmentDto;
//# sourceMappingURL=update-department.dto.js.map