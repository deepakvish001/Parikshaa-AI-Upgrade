import java.io.*;
import java.util.*;

public class Main {
    // shape is "row" or "ring". Return "First" or "Second".
    static String pickWinner(long n, long k, String shape) {
        boolean first;
        if (k == 1) first = n % 2 == 1;
        else if (shape.equals("row")) first = true;
        else first = n <= k;
        return first ? "First" : "Second";  // viz: rack
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long k = in.nextLong();
            String shape = in.next();
            out.append(pickWinner(n, k, shape)).append('\n');
        }
        System.out.print(out);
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
