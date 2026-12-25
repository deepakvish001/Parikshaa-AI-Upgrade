import java.io.*;
import java.util.*;

public class Main {
    static List<Integer> planRound(int n, long d) {
        List<Integer> order = new ArrayList<>();
        if (d < n - 1 || d > (long) n * (n - 1) / 2) return order;
        long extra = d - (n - 1);
        order.add(1);
        int low = 2, high = n;
        boolean atLeft = true;
        while (low <= high) {
            int size = high - low + 1;
            if (extra >= size - 1) {
                extra -= size - 1;
                order.add(atLeft ? high : low);  // viz: jump
                if (atLeft) high--;
                else low++;
                atLeft = !atLeft;
                continue;
            }
            int straight = size - (int) extra - 1;
            List<Integer> tail = new ArrayList<>();
            if (atLeft) {
                for (int x = low; x < low + straight; x++) tail.add(x);
                for (int x = high; x >= low + straight; x--) tail.add(x);
            } else {
                for (int x = high; x > high - straight; x--) tail.add(x);
                for (int x = low; x <= high - straight; x++) tail.add(x);
            }
            order.addAll(tail);  // viz: tail
            break;
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        List<Integer> order = planRound(n, d);
        StringBuilder out = new StringBuilder();
        if (order.isEmpty()) out.append(-1);
        for (int x : order) out.append(x).append(' ');
        System.out.println(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
