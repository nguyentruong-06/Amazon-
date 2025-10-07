using System.Web;
using System.Web.Mvc;

namespace Nguyễn_Bá_TRường_KTFE
{
    public class FilterConfig
    {
        public static void RegisterGlobalFilters(GlobalFilterCollection filters)
        {
            filters.Add(new HandleErrorAttribute());
        }
    }
}
